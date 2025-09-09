#!/bin/bash

# =====================================================
# Blog System Database Restore Script
# Description: Restore database from backup file
# Usage: ./restore.sh <backup_file> [--force]
# =====================================================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check arguments
if [ $# -lt 1 ]; then
    echo -e "${RED}Usage: $0 <backup_file> [--force]${NC}"
    echo -e "${YELLOW}Example: $0 ./backups/blog_system_full_20250830_120000.sql.gz${NC}"
    exit 1
fi

BACKUP_FILE=$1
FORCE_RESTORE=${2:-""}

# Load environment variables
if [ -f "../config/.env" ]; then
    source ../config/.env
else
    echo -e "${RED}Error: .env file not found${NC}"
    exit 1
fi

# Set defaults if not provided
DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-3306}
DB_NAME=${DB_NAME:-blog_system}
DB_USER=${DB_USER:-root}

echo -e "${BLUE}===========================================${NC}"
echo -e "${BLUE}Blog System Database Restore${NC}"
echo -e "${BLUE}===========================================${NC}"

# Check if backup file exists
if [ ! -f "$BACKUP_FILE" ]; then
    echo -e "${RED}Error: Backup file '$BACKUP_FILE' not found${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Backup file found: $(basename "$BACKUP_FILE")${NC}"

# Check file extension and prepare for restoration
TEMP_FILE=""
if [[ "$BACKUP_FILE" == *.gz ]]; then
    echo -e "${BLUE}Decompressing backup file...${NC}"
    TEMP_FILE="/tmp/$(basename "$BACKUP_FILE" .gz)"
    gunzip -c "$BACKUP_FILE" > "$TEMP_FILE"
    RESTORE_FILE="$TEMP_FILE"
    echo -e "${GREEN}✓ Backup file decompressed${NC}"
else
    RESTORE_FILE="$BACKUP_FILE"
fi

# Prompt for password if not provided
if [ -z "$DB_PASSWORD" ]; then
    echo -e "${YELLOW}Enter database password for user '$DB_USER':${NC}"
    read -s DB_PASSWORD
fi

# Test database connection
echo -e "${BLUE}Testing database connection...${NC}"
if ! mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" -e "SELECT 1;" &> /dev/null; then
    echo -e "${RED}Error: Cannot connect to database${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Database connection successful${NC}"

# Check if database exists and has data
DB_EXISTS=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" -e "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = '$DB_NAME';" -s -N)
TABLE_COUNT=0

if [ -n "$DB_EXISTS" ]; then
    TABLE_COUNT=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '$DB_NAME';" -s -N)
    echo -e "${YELLOW}Warning: Database '$DB_NAME' exists with $TABLE_COUNT tables${NC}"
fi

# Confirm restoration if database has data and --force not used
if [ "$TABLE_COUNT" -gt 0 ] && [ "$FORCE_RESTORE" != "--force" ]; then
    echo -e "${RED}⚠️  WARNING: This will overwrite the existing database!${NC}"
    echo -e "${YELLOW}Current database has $TABLE_COUNT tables that will be lost.${NC}"
    echo -e "${YELLOW}Do you want to continue? (yes/no):${NC}"
    read -r CONFIRM
    
    if [ "$CONFIRM" != "yes" ] && [ "$CONFIRM" != "y" ]; then
        echo -e "${YELLOW}Restore cancelled by user${NC}"
        # Clean up temp file
        [ -n "$TEMP_FILE" ] && rm -f "$TEMP_FILE"
        exit 0
    fi
fi

# Create backup of current database before restore (if it exists)
if [ "$TABLE_COUNT" -gt 0 ]; then
    echo -e "${BLUE}Creating backup of current database...${NC}"
    CURRENT_BACKUP="./backups/${DB_NAME}_pre_restore_$(date +"%Y%m%d_%H%M%S").sql"
    mkdir -p ./backups
    
    mysqldump -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" \
        --single-transaction \
        --routines \
        --triggers \
        --events \
        --add-drop-database \
        --databases "$DB_NAME" > "$CURRENT_BACKUP"
    
    gzip "$CURRENT_BACKUP"
    echo -e "${GREEN}✓ Current database backed up to: $(basename "$CURRENT_BACKUP.gz")${NC}"
fi

# Perform restoration
echo -e "${BLUE}Restoring database from backup...${NC}"
mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" < "$RESTORE_FILE"
echo -e "${GREEN}✓ Database restored successfully${NC}"

# Verify restoration
echo -e "${BLUE}Verifying restoration...${NC}"
NEW_TABLE_COUNT=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '$DB_NAME';" -s -N)

if [ "$NEW_TABLE_COUNT" -gt 0 ]; then
    echo -e "${GREEN}✓ Restoration verified: $NEW_TABLE_COUNT tables restored${NC}"
else
    echo -e "${RED}Error: No tables found after restoration${NC}"
    exit 1
fi

# Clean up temp file
if [ -n "$TEMP_FILE" ]; then
    rm -f "$TEMP_FILE"
    echo -e "${GREEN}✓ Temporary files cleaned up${NC}"
fi

# Display summary
echo -e "${BLUE}===========================================${NC}"
echo -e "${GREEN}Database restoration completed successfully!${NC}"
echo -e "${BLUE}===========================================${NC}"
echo -e "Database: ${GREEN}$DB_NAME${NC}"
echo -e "Host: ${GREEN}$DB_HOST:$DB_PORT${NC}"
echo -e "Tables restored: ${GREEN}$NEW_TABLE_COUNT${NC}"
echo -e "Backup file: ${GREEN}$(basename "$BACKUP_FILE")${NC}"
echo -e "${BLUE}===========================================${NC}"

echo -e "${GREEN}Restoration process completed!${NC}"
echo -e "${YELLOW}Note: You may need to restart your application to reflect the changes.${NC}"
