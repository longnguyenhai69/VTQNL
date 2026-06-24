# Khởi động toàn bộ hệ thống quản lý vật tư
# Chạy: .\start.ps1

Write-Host "=== He thong quan ly vat tu ===" -ForegroundColor Cyan

# Kiểm tra Java (cần cho Firebase Emulator)
$java = Get-Command java -ErrorAction SilentlyContinue
if (-not $java) {
    Write-Host "CANH BAO: Chua cai Java. Firebase Emulator can Java 11+." -ForegroundColor Yellow
    Write-Host "Tai Java tai: https://adoptium.net" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host "1. Dang khoi dong Firebase Emulator..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\admin\Desktop\lập trình\XNVT'; firebase emulators:start --project demo-xnvt" -WindowStyle Normal

Write-Host "   Cho emulator khoi dong (15 giay)..." -ForegroundColor Gray
Start-Sleep -Seconds 15

Write-Host "2. Dang tao tai khoan test..." -ForegroundColor Green
cd "c:\Users\admin\Desktop\lập trình\XNVT"
node seed.js

Write-Host "3. Dang khoi dong Backend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\admin\Desktop\lập trình\XNVT\backend'; npm run dev" -WindowStyle Normal

Write-Host "4. Dang khoi dong Frontend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\admin\Desktop\lập trình\XNVT\frontend'; npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "=== SAN SANG ===" -ForegroundColor Cyan
Write-Host "App:        http://localhost:5173" -ForegroundColor White
Write-Host "Emulator UI: http://localhost:4000" -ForegroundColor White
Write-Host ""
Write-Host "TAI KHOAN TEST:" -ForegroundColor Yellow
Write-Host "  cong_truong : congtruong@demo.com  / 123456"
Write-Host "  ky_thuat    : kythuat@demo.com     / 123456"
Write-Host "  pho_tgd     : photgd@demo.com      / 123456"
Write-Host "  vat_tu      : vattu@demo.com        / 123456"
