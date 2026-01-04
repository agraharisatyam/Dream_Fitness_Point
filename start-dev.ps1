# PowerShell script to start Next.js dev server with OneDrive workaround
Write-Host "Stopping any running Node processes..." -ForegroundColor Yellow
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force -ErrorAction SilentlyContinue

Write-Host "Cleaning .next folder..." -ForegroundColor Yellow
if (Test-Path .next) {
    try {
        Remove-Item -Recurse -Force .next -ErrorAction Stop
        Write-Host ".next folder deleted successfully" -ForegroundColor Green
    } catch {
        Write-Host "Warning: Could not delete .next folder. OneDrive may be syncing it." -ForegroundColor Red
        Write-Host "Please exclude .next from OneDrive sync or stop OneDrive temporarily." -ForegroundColor Yellow
        Write-Host "Press any key to continue anyway..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
}

Write-Host "Starting Next.js dev server..." -ForegroundColor Green
$env:NEXT_TELEMETRY_DISABLED = "1"
npm run dev
