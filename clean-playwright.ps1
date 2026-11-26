# Playwright Cleanup Script
# Run this if you encounter EPERM errors

Write-Host "🧹 Cleaning Playwright test results..." -ForegroundColor Green

# Stop any running Node.js/Playwright processes
Write-Host "Stopping Node.js processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Wait a moment for processes to fully stop
Start-Sleep -Seconds 2

# Clean temp directory
$tempDir = "$env:TEMP\playwright-results"
if (Test-Path $tempDir) {
    Write-Host "Removing temp directory: $tempDir" -ForegroundColor Yellow
    Remove-Item -Path $tempDir -Recurse -Force -ErrorAction SilentlyContinue
}

# Clean local directories (if they exist)
$localDirs = @("test-results", "playwright-report", "blob-report")
foreach ($dir in $localDirs) {
    if (Test-Path $dir) {
        Write-Host "Removing local directory: $dir" -ForegroundColor Yellow
        Remove-Item -Path $dir -Recurse -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "✅ Cleanup completed!" -ForegroundColor Green
Write-Host "You can now run 'npm test' without permission errors." -ForegroundColor Cyan