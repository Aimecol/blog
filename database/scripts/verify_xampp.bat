@echo off
REM =====================================================
REM Blog System Database Verification for XAMPP
REM Description: Verify database installation and show statistics
REM Usage: verify_xampp.bat
REM =====================================================

echo ==========================================
echo Blog System Database Verification
echo ==========================================
echo.

REM Test MySQL connection
mysql -u root -e "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Cannot connect to MySQL!
    echo Please ensure XAMPP MySQL service is running.
    pause
    exit /b 1
)

echo ✓ MySQL connection successful
echo.

REM Check if database exists
for /f %%i in ('mysql -u root -e "SELECT COUNT(*) FROM information_schema.schemata WHERE schema_name = 'blog_system';" -s -N') do set DB_EXISTS=%%i

if %DB_EXISTS% equ 0 (
    echo ERROR: Database 'blog_system' does not exist!
    echo Please run setup_xampp.bat first.
    pause
    exit /b 1
)

echo ✓ Database 'blog_system' exists
echo.

REM Get table count
for /f %%i in ('mysql -u root blog_system -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'blog_system';" -s -N') do set TABLE_COUNT=%%i

echo ✓ Tables found: %TABLE_COUNT%
echo.

REM Show table list
echo Database Tables:
echo ================
mysql -u root blog_system -e "SELECT table_name as 'Table Name', table_rows as 'Rows' FROM information_schema.tables WHERE table_schema = 'blog_system' ORDER BY table_name;"

echo.
echo Content Statistics:
echo ==================
mysql -u root blog_system -e "SELECT 'Total Users' as Metric, COUNT(*) as Count FROM users UNION ALL SELECT 'Published Posts', COUNT(*) FROM posts WHERE status = 'published' UNION ALL SELECT 'Total Comments', COUNT(*) FROM comments WHERE status = 'approved' UNION ALL SELECT 'Categories', COUNT(*) FROM categories UNION ALL SELECT 'Tags', COUNT(*) FROM tags UNION ALL SELECT 'Media Files', COUNT(*) FROM media_files;"

echo.
echo User Roles:
echo ===========
mysql -u root blog_system -e "SELECT r.name as 'Role', r.display_name as 'Display Name', COUNT(ur.user_id) as 'Users' FROM roles r LEFT JOIN user_roles ur ON r.id = ur.role_id GROUP BY r.id, r.name, r.display_name ORDER BY r.level DESC;"

echo.
echo Sample Posts:
echo =============
mysql -u root blog_system -e "SELECT title as 'Title', status as 'Status', published_at as 'Published' FROM posts ORDER BY created_at DESC LIMIT 5;"

echo.
echo ==========================================
echo Database verification completed!
echo ==========================================
echo.
echo Access your database:
echo • phpMyAdmin: http://localhost/phpmyadmin
echo • Database: blog_system
echo • User: root (no password)
echo.
echo Press any key to exit.
pause >nul
