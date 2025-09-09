@echo off
REM =====================================================
REM Blog System Database Setup for XAMPP
REM Description: Automated database setup for XAMPP environment
REM Usage: setup_xampp.bat
REM =====================================================

echo ==========================================
echo Blog System Database Setup for XAMPP
echo ==========================================
echo.

REM Check if MySQL is accessible
echo Testing MySQL connection...
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MySQL command not found!
    echo Please ensure XAMPP is installed and MySQL is in your PATH.
    echo.
    echo To add MySQL to PATH:
    echo 1. Add C:\xampp\mysql\bin to your system PATH
    echo 2. Or run this script from XAMPP shell
    pause
    exit /b 1
)

echo ✓ MySQL command found
echo.

REM Test MySQL connection
echo Testing MySQL connection to localhost...
mysql -u root -e "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Cannot connect to MySQL!
    echo Please ensure:
    echo 1. XAMPP is running
    echo 2. MySQL service is started
    echo 3. MySQL is accessible without password
    echo.
    echo If MySQL requires a password, please use phpMyAdmin instead.
    pause
    exit /b 1
)

echo ✓ MySQL connection successful
echo.

REM Create database
echo Creating database 'blog_system'...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS blog_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create database
    pause
    exit /b 1
)

echo ✓ Database 'blog_system' created
echo.

REM Import schema
echo Importing database schema...
if not exist "..\schema.sql" (
    echo ERROR: schema.sql not found!
    echo Please ensure you're running this from the database\scripts folder
    pause
    exit /b 1
)

mysql -u root blog_system < "..\schema.sql"
if %errorlevel% neq 0 (
    echo ERROR: Failed to import schema
    pause
    exit /b 1
)

echo ✓ Database schema imported
echo.

REM Import default data (using safe version to avoid trigger conflicts)
echo Importing default data...
if not exist "..\seeds\safe_default_data.sql" (
    echo ERROR: safe_default_data.sql not found!
    pause
    exit /b 1
)

mysql -u root blog_system < "..\seeds\safe_default_data.sql"
if %errorlevel% neq 0 (
    echo ERROR: Failed to import default data
    pause
    exit /b 1
)

echo ✓ Default data imported
echo.

REM Verify installation
echo Verifying installation...
for /f %%i in ('mysql -u root blog_system -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'blog_system';" -s -N') do set TABLE_COUNT=%%i

if %TABLE_COUNT% gtr 0 (
    echo ✓ Installation verified: %TABLE_COUNT% tables created
) else (
    echo ERROR: No tables found in database
    pause
    exit /b 1
)

echo.
echo ==========================================
echo Database setup completed successfully!
echo ==========================================
echo Database: blog_system
echo Host: localhost:3306
echo User: root
echo Tables created: %TABLE_COUNT%
echo ==========================================
echo.
echo Default admin credentials:
echo Username: admin
echo Email: admin@example.com
echo Password: admin123
echo.
echo ⚠️  IMPORTANT: Change the default password before production!
echo.
echo You can now:
echo 1. Access phpMyAdmin at http://localhost/phpmyadmin
echo 2. View your database tables
echo 3. Start your blog application
echo.
echo Setup complete! Press any key to exit.
pause >nul
