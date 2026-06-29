$ErrorActionPreference = 'Stop'

Set-Location $PSScriptRoot

if (-not (Test-Path 'dist/index.html')) {
    Write-Host 'Compilando frontend con Vite...'
    npm run build
}

Write-Host 'Generando ejecutable con PyInstaller...'

$pyinstallerArgs = @(
    '--noconsole',
    '--onefile',
    '--icon=Juan-Con_icon.ico',
    '--add-data', 'dist;dist',
    '--add-data', 'Juan-Con_icon.ico;.',
    '--name', 'Juan-Con-App',
    'main.py'
)

if (Get-Command pyinstaller -ErrorAction SilentlyContinue) {
    & pyinstaller @pyinstallerArgs
} else {
    Write-Host 'pyinstaller no está en PATH. Usando python -m PyInstaller...'
    & python -m PyInstaller @pyinstallerArgs
}

Write-Host 'Listo. El ejecutable queda en:'
Get-ChildItem dist -ErrorAction SilentlyContinue | Out-Null
Get-ChildItem .\dist\Juan-Con-App.exe -ErrorAction SilentlyContinue
