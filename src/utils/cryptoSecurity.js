// ============================================================================
// 강력한 보안 및 암호화 핵심 유틸리티 (Web Crypto API 표준 구현)
// - 교사 비밀번호: PBKDF2-SHA256 (100,000회 반복 + 16바이트 랜덤 Salt) 단방향 해싱
// - 민감 데이터(교사 프로필, 학생 활동 제출물, 피드백): AES-256-GCM (랜덤 IV) 양방향 암호화
// - 아이디 조회 키: SHA-256 단방향 해시
// ============================================================================

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

// 환경변수에 설정된 암호화 키를 우선 사용하고, 미설정 시 로컬 체험용 기본 패스프레이즈를 사용합니다.
// 실제 Vercel 배포 시 반드시 VITE_ENCRYPTION_KEY 환경변수를 32자 이상 강력하게 지정하세요.
const APP_ENCRYPTION_PASSPHRASE =
  (import.meta.env && import.meta.env.VITE_ENCRYPTION_KEY) ||
  'aiforcus26-sdgs-ai-maker-local-demo-encryption-key-v1';

/**
 * Uint8Array 바이트 배열을 16진수(Hex) 문자열로 변환합니다.
 */
function bytesToHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * 16진수(Hex) 문자열을 Uint8Array 바이트 배열로 되돌립니다.
 */
function hexToBytes(hex) {
  const result = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    result[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return result;
}

/**
 * Uint8Array 바이트 배열을 Base64 문자열로 변환합니다.
 */
function bytesToBase64(bytes) {
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

/**
 * Base64 문자열을 Uint8Array 바이트 배열로 되돌립니다.
 */
function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * 교사 아이디 등 식별자를 단방향 SHA-256 해시로 변환합니다.
 * 데이터베이스에 아이디 원문이 그대로 노출되지 않도록 보호합니다.
 */
export async function sha256Hash(plainText) {
  const normalized = String(plainText || '').trim().toLowerCase();
  const digest = await crypto.subtle.digest('SHA-256', textEncoder.encode(normalized));
  return bytesToHex(new Uint8Array(digest));
}

/**
 * PBKDF2-SHA256 알고리즘으로 비밀번호를 안전하게 단방향 해싱합니다.
 * - saltHex를 넘기지 않으면 16바이트 암호학적 난수 솔트를 새로 생성합니다.
 * - 100,000회 반복 연산으로 무차별 대입 공격(Brute-force)을 방어합니다.
 */
export async function hashPassword(password, existingSaltHex = null) {
  const saltBytes = existingSaltHex
    ? hexToBytes(existingSaltHex)
    : crypto.getRandomValues(new Uint8Array(16));

  const baseKey = await crypto.subtle.importKey(
    'raw',
    textEncoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    256
  );

  return {
    saltHex: bytesToHex(saltBytes),
    hashHex: bytesToHex(new Uint8Array(derivedBits)),
  };
}

/**
 * 입력된 비밀번호가 저장된 솔트·해시값과 일치하는지 검증합니다.
 */
export async function verifyPassword(password, saltHex, expectedHashHex) {
  const { hashHex } = await hashPassword(password, saltHex);
  // 타이밍 공격 완화를 위해 모든 문자를 끝까지 비교합니다.
  if (hashHex.length !== expectedHashHex.length) return false;
  let diff = 0;
  for (let i = 0; i < hashHex.length; i += 1) {
    diff |= hashHex.charCodeAt(i) ^ expectedHashHex.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * AES-256-GCM 암호화용 256비트 대칭키를 파생합니다.
 */
async function getAesKey() {
  const keyMaterial = await crypto.subtle.digest(
    'SHA-256',
    textEncoder.encode(APP_ENCRYPTION_PASSPHRASE)
  );
  return crypto.subtle.importKey(
    'raw',
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * 객체 또는 문자열 데이터를 데이터베이스 저장·전송 전에 AES-256-GCM으로 암호화합니다.
 * 반환 형식: "v1:<Base64 IV>:<Base64 암호문>"
 */
export async function encryptData(plainData) {
  const aesKey = await getAesKey();
  const iv = crypto.getRandomValues(new Uint8Array(12)); // 96비트 랜덤 초기화 벡터(IV)
  const jsonString = JSON.stringify(plainData);

  const cipherBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    aesKey,
    textEncoder.encode(jsonString)
  );

  return `v1:${bytesToBase64(iv)}:${bytesToBase64(new Uint8Array(cipherBuffer))}`;
}

/**
 * AES-256-GCM 암호문을 복호화하여 원래의 자바스크립트 객체로 복원합니다.
 */
export async function decryptData(encryptedString) {
  if (!encryptedString || typeof encryptedString !== 'string') {
    return null;
  }
  const parts = encryptedString.split(':');
  if (parts.length !== 3 || parts[0] !== 'v1') {
    return null;
  }

  try {
    const aesKey = await getAesKey();
    const iv = base64ToBytes(parts[1]);
    const cipherBytes = base64ToBytes(parts[2]);

    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      aesKey,
      cipherBytes
    );

    return JSON.parse(textDecoder.decode(plainBuffer));
  } catch {
    return null;
  }
}

/**
 * 학생이 쉽게 입력할 수 있는 6자리 학급 참여 코드를 암호학적 난수로 생성합니다.
 * 헷갈리는 문자(0, O, 1, I)를 제외하여 교실 칠판이나 화면에서 보고 입력하기 편리합니다.
 */
export function generateJoinCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const randomBytes = crypto.getRandomValues(new Uint8Array(6));
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[randomBytes[i] % alphabet.length];
  }
  return code;
}

/**
 * 로컬 모드용 UUID 생성기
 */
export function generateSafeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
