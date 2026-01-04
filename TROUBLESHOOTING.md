# Troubleshooting OneDrive Permission Issues

## Problem
Getting `EPERM: operation not permitted` error when running `npm run dev` because OneDrive is syncing the `.next` folder.

## Solutions

### Solution 1: Exclude .next from OneDrive (Recommended)

1. **Right-click the `.next` folder** in File Explorer
2. Select **"Always keep on this device"** (prevents OneDrive from syncing it)
3. Or go to **OneDrive Settings → Sync and backup → Advanced settings**
4. Choose **"Choose folders to sync"** and exclude the `.next` folder

### Solution 2: Move Project Outside OneDrive

Move your project to a local folder that's not synced:
```powershell
# Create a local projects folder
New-Item -ItemType Directory -Path "C:\Projects" -Force

# Move your project (close VS Code/Cursor first)
Move-Item "C:\Users\SHUBHAM\OneDrive\Desktop\DreamFitnessPointWebsite" "C:\Projects\"
```

### Solution 3: Disable OneDrive Temporarily

1. Right-click OneDrive icon in system tray
2. Click **Settings**
3. Go to **Sync and backup**
4. Click **"Stop syncing"** temporarily while developing

### Solution 4: Use WSL (Windows Subsystem for Linux)

If you have WSL installed, you can develop in the Linux environment where OneDrive won't interfere.

### Solution 5: Run as Administrator

Sometimes running PowerShell as Administrator can bypass permission issues:
1. Right-click PowerShell
2. Select **"Run as Administrator"**
3. Navigate to project and run `npm run dev`

## Quick Fix Commands

```powershell
# Stop all Node processes
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# Delete .next folder
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# Run with telemetry disabled
$env:NEXT_TELEMETRY_DISABLED=1; npm run dev
```

## Prevention

The `.onedriveignore` file has been created to help, but you may need to manually configure OneDrive to respect it or exclude the folder.
