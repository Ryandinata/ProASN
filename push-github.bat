@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"

set "REPO_URL=https://github.com/Ryandinata/ProASN.git"
set "GIT_NAME=Ryandinata"
set "GIT_EMAIL=gderyandinata@gmail.com"
set "BRANCH=main"

echo ========================================================
echo   ProASN Studio - Push ke GitHub
echo   Repo  : %REPO_URL%
echo   Email : %GIT_EMAIL%
echo ========================================================
echo.

where git >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Git belum terpasang atau tidak ditemukan di PATH.
    pause
    exit /b 1
)

if not exist ".git" (
    echo [1/5] Inisialisasi repository Git baru...
    git init -b %BRANCH%
    if errorlevel 1 (
        git init
        git checkout -b %BRANCH%
    )
) else (
    echo [1/5] Repository Git sudah ada.
)

echo [2/5] Mengatur identitas Git lokal...
git config user.name "%GIT_NAME%"
git config user.email "%GIT_EMAIL%"

git remote get-url origin >nul 2>nul
if errorlevel 1 (
    echo [3/5] Menambahkan remote origin...
    git remote add origin "%REPO_URL%"
) else (
    echo [3/5] Memastikan URL remote origin...
    git remote set-url origin "%REPO_URL%"
)

echo.
echo [4/5] Daftar perubahan yang akan di-push (folder hapus/ otomatis diabaikan):
git status -s
echo.

set "COMMIT_MSG="
set /p "COMMIT_MSG=Masukkan pesan commit (Enter untuk default): "
if "%COMMIT_MSG%"=="" (
    set "COMMIT_MSG=Update ProASN Studio"
)

git add -A
git diff --cached --quiet
if errorlevel 1 (
    git commit -m "%COMMIT_MSG%"
    if errorlevel 1 (
        echo [ERROR] Gagal membuat commit.
        pause
        exit /b 1
    )
) else (
    echo [INFO] Tidak ada perubahan file baru untuk di-commit. Lanjut push...
)

git branch -M %BRANCH%

echo.
echo [5/5] Pushing ke GitHub (%BRANCH%)...
git push -u origin %BRANCH%
if errorlevel 1 (
    echo.
    echo [PERINGATAN] Push gagal. Kemungkinan penyebab:
    echo   1. Belum login GitHub di Git Credential Manager, atau
    echo   2. Repo di GitHub sudah punya commit awal (misal README).
    echo      Jika repo sudah ada isinya, coba jalankan:
    echo      git pull origin %BRANCH% --rebase
    echo      lalu jalankan push-github.bat ini lagi.
    echo.
    pause
    exit /b 1
)

echo.
echo [SUKSES] Semua perubahan berhasil di-push ke:
echo https://github.com/Ryandinata/ProASN
echo.
pause
