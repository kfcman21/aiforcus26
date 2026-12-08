param(
  [string]$CommitMessage = "Update aiforcus26 SDGs AI Maker platform"
)

# ============================================================================
# N: 드라이브(.git 폴더 생성 제한 환경)에서 안전하게 GitHub로 푸시하는 도우미 스크립트
# $PSScriptRoot를 사용하여 한글 폴더 경로에서도 100% 정확하게 파일을 동기화합니다.
# ============================================================================

$SourceDir = $PSScriptRoot
$StageDir = Join-Path $env:TEMP "aiforcus26-git-sync"
$RepoUrl = "https://github.com/kfcman21/aiforcus26.git"

Write-Host "[1/4] 스테이징 폴더 준비 중: $StageDir" -ForegroundColor Cyan
if (Test-Path $StageDir) {
  Remove-Item -Recurse -Force $StageDir
}
git clone $RepoUrl $StageDir

Write-Host "[2/4] 소스 파일 동기화 중 (node_modules, dist, .git 제외)..." -ForegroundColor Cyan
robocopy $SourceDir $StageDir /MIR /XD node_modules dist .git /XF *.log tailwind.config.js | Out-Null

# 안전한 .gitignore 보장
@"
node_modules/
dist/
.env
.env.local
.env.*.local
*.log
.DS_Store
Thumbs.db
"@ | Set-Content -Path (Join-Path $StageDir ".gitignore") -Encoding UTF8

Write-Host "[3/4] 변경 사항 커밋 및 GitHub 푸시 중..." -ForegroundColor Cyan
Set-Location $StageDir
git config user.email "17187295+kfcman21@users.noreply.github.com"
git add -A
git status --short
git commit -m $CommitMessage
git push origin main

Write-Host "[4/4] 완료! Vercel이 GitHub 변경을 감지해 자동으로 재배포합니다." -ForegroundColor Green
