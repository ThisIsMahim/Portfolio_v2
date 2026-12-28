# Build Portfolio v2 (pure Blood + anomalyco/blood-web -> dist/).
# Usage: pwsh -File scripts/build.ps1 [-SkipTests] [-SkipLint]
[CmdletBinding()]
param(
    [switch]$SkipTests,
    [switch]$SkipLint
)

$ErrorActionPreference = 'Stop'
$Root = [System.IO.Path]::GetFullPath((Split-Path -Parent $PSScriptRoot))

$env:Path = "$env:LOCALAPPDATA\Programs\Blood\bin;C:\Program Files\LLVM\bin;" + $env:Path
$env:BLOOD_CC = "C:\Program Files\LLVM\bin\clang.exe"

$DbDir = Join-Path ([System.IO.Path]::GetTempPath()) "portfolio-v2-blood-db"

Push-Location $Root
try {
    New-Item -ItemType Directory -Force -Path "target" | Out-Null

    Write-Host "==> blood check"
    & blood --db $DbDir check --all-errors
    if ($LASTEXITCODE -ne 0) { throw "blood check failed ($LASTEXITCODE)" }

    if (-not $SkipLint) {
        Write-Host "==> blood lint"
        & blood --db $DbDir lint shared app builder
        if ($LASTEXITCODE -ne 0) { throw "blood lint failed ($LASTEXITCODE)" }
    }

    if (-not $SkipTests) {
        Write-Host "==> blood test"
        & blood --db $DbDir test shared app builder
        if ($LASTEXITCODE -ne 0 -and $LASTEXITCODE -ne 2) { throw "blood test failed ($LASTEXITCODE)" }
    }

    Write-Host "==> build portfolio.wasm (wasm32-unknown-unknown)"
    & blood --db $DbDir build pf_app.root -o target/portfolio.wasm --emit cdylib --target wasm32-unknown-unknown --opt z
    if ($LASTEXITCODE -ne 0) { throw "wasm build failed ($LASTEXITCODE)" }

    Write-Host "==> build pf_builder.exe (native SSG)"
    & blood --db $DbDir build pf_builder.main -o target/pf_builder.exe
    if ($LASTEXITCODE -ne 0) { throw "builder build failed ($LASTEXITCODE)" }

    Write-Host "==> run pf_builder.exe -> dist/"
    & .\target\pf_builder.exe dist
    if ($LASTEXITCODE -ne 0) { throw "site generation failed ($LASTEXITCODE)" }

    $wasmKb = [math]::Round((Get-Item "target/portfolio.wasm").Length / 1KB, 1)
    Write-Host "==> Done! portfolio.wasm = ${wasmKb} KB | Output: $Root\dist"
} finally {
    Pop-Location
}
