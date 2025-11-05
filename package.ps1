# PowerShell Script to Package JC Interceptor Extension
# Usage: .\package.ps1

Write-Host "[*] Packaging JC Interceptor Extension..." -ForegroundColor Cyan

# Get version from manifest.json
$manifest = Get-Content "manifest.json" | ConvertFrom-Json
$version = $manifest.version
$packageName = "jc-interceptor-v$version.zip"

Write-Host "Version: $version" -ForegroundColor Yellow

# Check if icons exist
$iconPath = "icons"
if (-not (Test-Path $iconPath)) {
    Write-Host "[!] Warning: icons folder not found!" -ForegroundColor Yellow
    Write-Host "    Extension will work but use default Chrome icons" -ForegroundColor Yellow
} else {
    $iconFiles = @("icon16.png", "icon32.png", "icon48.png", "icon128.png")
    $missingIcons = @()
    
    foreach ($icon in $iconFiles) {
        if (-not (Test-Path "$iconPath\$icon")) {
            $missingIcons += $icon
        }
    }
    
    if ($missingIcons.Count -gt 0) {
        Write-Host "[!] Warning: Missing icon files:" -ForegroundColor Yellow
        $missingIcons | ForEach-Object { Write-Host "    - $_" -ForegroundColor Yellow }
        Write-Host "    Run create-icons.html to generate them" -ForegroundColor Yellow
    }
}

# Files to include in the package
$filesToInclude = @(
    "manifest.json",
    "background.js",
    "popup.html",
    "popup.css",
    "popup.js",
    "options.html",
    "options.css",
    "options.js"
)

# Add icons if they exist
if (Test-Path $iconPath) {
    $filesToInclude += "icons"
}

Write-Host ""
Write-Host "[*] Files to package:" -ForegroundColor Cyan
$filesToInclude | ForEach-Object { Write-Host "    [+] $_" -ForegroundColor Green }

# Remove old package if it exists
if (Test-Path $packageName) {
    Write-Host ""
    Write-Host "[*] Removing old package..." -ForegroundColor Yellow
    Remove-Item $packageName -Force
}

# Create the ZIP package
Write-Host ""
Write-Host "[*] Creating package: $packageName" -ForegroundColor Cyan

try {
    Compress-Archive -Path $filesToInclude -DestinationPath $packageName -CompressionLevel Optimal -Force
    
    # Get file size
    $fileSize = (Get-Item $packageName).Length
    $fileSizeKB = [math]::Round($fileSize / 1KB, 2)
    
    Write-Host ""
    Write-Host "[+] Package created successfully!" -ForegroundColor Green
    Write-Host "    File: $packageName" -ForegroundColor Green
    Write-Host "    Size: $fileSizeKB KB" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "[*] Next Steps:" -ForegroundColor Cyan
    Write-Host "    1. Test the package by loading as unpacked in Chrome" -ForegroundColor White
    Write-Host "    2. Upload to Chrome Web Store Developer Dashboard" -ForegroundColor White
    Write-Host "    3. Visit: https://chrome.google.com/webstore/devconsole" -ForegroundColor White
    
} catch {
    Write-Host ""
    Write-Host "[-] Error creating package: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "[+] Done!" -ForegroundColor Green
