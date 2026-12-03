@echo off
:: Batch file to open port 5175 for Vite dev server in Windows Defender Firewall
echo ========================================================
echo Opening Port 5175 in Windows Defender Firewall
echo ========================================================
echo.
netsh advfirewall firewall add rule name="Vite Dev Server (Port 5175)" dir=in action=allow protocol=TCP localport=5175
echo.
if %errorlevel% neq 0 (
    echo [ERROR] Please right-click this file and select "Run as administrator".
) else (
    echo [SUCCESS] Port 5175 is now OPEN for incoming local network traffic!
    echo.
    echo On your other devices (phone/tablet on the same Wi-Fi):
    echo Visit: http://192.168.100.164:5175
)
echo.
pause
