# Quick Fix for OneDrive Permission Error

## Immediate Solution

The `.next/trace` file is locked by OneDrive. Here's the fastest fix:

### Option 1: Use the PowerShell Script (Easiest)
```powershell
.\start-dev.ps1
```

### Option 2: Manual Steps

1. **Close VS Code/Cursor completely**

2. **Stop OneDrive Sync temporarily:**
   - Right-click OneDrive icon in system tray
   - Click "Pause syncing" → "2 hours"

3. **Delete .next folder:**
   ```powershell
   Remove-Item -Recurse -Force .next
   ```

4. **Start dev server:**
   ```powershell
   npm run dev
   ```

### Option 3: Exclude .next from OneDrive (Permanent Fix)

1. Open File Explorer
2. Navigate to your project folder
3. Right-click the `.next` folder
4. Select **"Always keep on this device"**
5. This prevents OneDrive from syncing it

### Option 4: Move Project (Best Long-term)

Move your project to a non-OneDrive location:
```powershell
# Create local projects folder
New-Item -ItemType Directory -Path "C:\Projects" -Force

# Close all editors, then move
Move-Item "C:\Users\SHUBHAM\OneDrive\Desktop\DreamFitnessPointWebsite" "C:\Projects\"
```

Then open the project from `C:\Projects\DreamFitnessPointWebsite`

## Why This Happens

OneDrive tries to sync the `.next` folder (build artifacts), which Next.js needs to write to constantly. This creates file lock conflicts.

## Prevention

- Always exclude `.next`, `node_modules`, and build folders from cloud sync
- Use local project folders for development
- Use `.onedriveignore` file (already created)
