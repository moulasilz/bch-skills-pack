param(
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
$PackRoot = (Resolve-Path $PSScriptRoot).Path
$CfgDir = Join-Path $env:USERPROFILE '.gemini\config'
$SkillsDest = Join-Path $CfgDir 'skills'
New-Item -ItemType Directory -Force -Path $SkillsDest | Out-Null

$skills = @('capcut-edit', 'clone-video-flow', 'video-prompt-flow', 'verify-and-stop')
foreach ($s in $skills) {
  $src = Join-Path $PackRoot "skills\$s"
  $dst = Join-Path $SkillsDest $s
  if ((Test-Path $dst) -and (-not $Force)) {
    Write-Host "[SKIP] Skill '$s' already exists (use -Force to overwrite)" -ForegroundColor Yellow
  } else {
    if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
    Copy-Item $src $dst -Recurse -Force
    Write-Host "[OK] Installed skill -> $dst" -ForegroundColor Green
  }
}

$launcherSrc = Join-Path $PackRoot 'launcher\playwright-chromium-launcher.mjs'
$launcherDst = Join-Path $CfgDir 'playwright-chromium-launcher.mjs'
if ((Test-Path $launcherDst) -and (-not $Force)) {
  Write-Host "[SKIP] playwright-chromium-launcher.mjs already exists (use -Force to replace; existing secrets in playwright-browsers.json are untouched)" -ForegroundColor Yellow
} else {
  if (Test-Path $launcherDst) { Copy-Item $launcherDst "$launcherDst.bak" -Force }
  Copy-Item $launcherSrc $launcherDst -Force
  Write-Host "[OK] Installed portable launcher -> $launcherDst" -ForegroundColor Green
}

$exampleCfg = Join-Path $PackRoot 'launcher\playwright-browsers.example.json'
$liveCfg = Join-Path $CfgDir 'playwright-browsers.json'
if (-not (Test-Path $liveCfg)) {
  Copy-Item $exampleCfg $liveCfg
  Write-Host "[WARN] Created starter $liveCfg — replace placeholder token locally before using extension mode." -ForegroundColor Yellow
} else {
  Write-Host "[OK] Existing playwright-browsers.json preserved" -ForegroundColor Green
}
