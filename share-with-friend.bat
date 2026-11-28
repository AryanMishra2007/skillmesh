@echo off
title SkillMesh - Cloudflare Live Share
color 0A
cls
echo ================================================================
echo        SkillMesh - Live Cloudflare Sharing Tunnel
echo ================================================================
echo.
echo [1/2] Starting local web server on http://localhost:8080 ...
start "" /b powershell -ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden -File "%~dp0server.ps1"
timeout /t 2 /nobreak >nul

echo [2/2] Connecting to Cloudflare Network...
echo.
echo ================================================================
echo  LOOK BELOW for the link ending in: .trycloudflare.com
echo  (Example: https://sample-name.trycloudflare.com)
echo.
echo  Copy and send that link to your friend!
echo.
echo  NOTE: The website stays ONLINE as long as this window is OPEN.
echo  To turn it OFF, simply close this window.
echo ================================================================
echo.
"%~dp0cloudflared.exe" tunnel --url http://localhost:8080 --http-host-header localhost
