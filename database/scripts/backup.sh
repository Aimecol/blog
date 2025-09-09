#!/bin/bash

# =====================================================
# Blog System Database Backup Script
# Description: Automated database backup with rotation
# Usage: ./backup.sh [full|schema|data]
# =====================================================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default backup type
BACKUP_TYPE=${1:-full}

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
BACKUP_PATH=${BACKUP_PATH:-./backups}
BACKUP_RETENTION_DAYS=${BACKUP_RETENTION_DAYS:-30}

# Create backup directory
mkdir -p "$BACKUP_PATH"

# Generate timestamp
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

echo -e "${BLUE}===========================================${NC}"
echo -e "${BLUE}Blog System Database Backup${NC}"
echo -e "${BLUE}Type: ${BACKUP_TYPE}${NC}"
echo -e "${BLUE}===========================================${NC}"

# Prompt for password if not provided
if [ -z "$DB_PASSWORD" ]; then
    echo -e "${YELLOW}Enter database password for user '$DB_USER':${NC}"
    read -s DB_PASSWORD
fi

# Test database connection
echo -e "${BLUE}Testing database connection...${NC}"
if ! mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "SELECT 1;" &> /dev/null; then
    echo -e "${RED}Error: Cannot connect to database${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Database connection successful${NC}"

# Perform backup based on type
case $BACKUP_TYPE in
    "full")
        echo -e "${BLUE}Creating full backup...${NC}"
        BACKUP_FILE="$BACKUP_PATH/${DB_NAME}_full_${TIMESTAMP}.sql"
        mysqldump -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" \
            --single-transaction \
            --routines \
            --triggers \
            --events \
            --add-drop-database \
            --databases "$DB_NAME" > "$BACKUP_FILE"
        ;;
    "schema")
        echo -e "${BLUE}Creating schema-only backup...${NC}"
        BACKUP_FILE="$BACKUP_PATH/${DB_NAME}_schema_${TIMESTAMP}.sql"
        mysqldump -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" \
            --no-data \
            --routines \
            --triggers \
            --events \
            --add-drop-database \
            --databases "$DB_NAME" > "$BACKUP_FILE"
        ;;
    "data")
        echo -e "${BLUE}Creating data-only backup...${NC}"
        BACKUP_FILE="$BACKUP_PATH/${DB_NAME}_data_${TIMESTAMP}.sql"
        mysqldump -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" \
            --no-create-info \
            --single-transaction \
            --databases "$DB_NAME" > "$BACKUP_FILE"
        ;;
    *)
        echo -e "${RED}Error: Invalid backup type. Use 'full', 'schema', or 'data'${NC}"
        exit 1
        ;;
esac

# Compress backup
echo -e "${BLUE}Compressing backup...${NC}"
gzip "$BACKUP_FILE"
BACKUP_FILE="${BACKUP_FILE}.gz"

# Get file size
BACKUP_SIZE=$(du -h "$BACKUP_FILE" | cut -f1)

echo -e "${GREEN}✓ Backup created: $(basename "$BACKUP_FILE") (${BACKUP_SIZE})${NC}"

# Clean up old backups
echo -e "${BLUE}Cleaning up old backups...${NC}"
DELETED_COUNT=$(find "$BACKUP_PATH" -name "${DB_NAME}_*.sql.gz" -type f -mtime +$BACKUP_RETENTION_DAYS -delete -print | wc -l)

if [ "$DELETED_COUNT" -gt 0 ]; then
    echo -e "${GREEN}✓ Deleted $DELETED_COUNT old backup(s)${NC}"
else
    echo -e "${GREEN}✓ No old backups to delete${NC}"
fi

# Verify backup integrity
echo -e "${BLUE}Verifying backup integrity...${NC}"
if gzip -t "$BACKUP_FILE"; then
    echo -e "${GREEN}✓ Backup integrity verified${NC}"
else
    echo -e "${RED}Error: Backup file is corrupted${NC}"
    exit 1
fi

# Display summary
echo -e "${BLUE}===========================================${NC}"
echo -e "${GREEN}Backup completed successfully!${NC}"
echo -e "${BLUE}===========================================${NC}"
echo -e "Backup file: ${GREEN}$(basename "$BACKUP_FILE")${NC}"
echo -e "File size: ${GREEN}$BACKUP_SIZE${NC}"
echo -e "Location: ${GREEN}$BACKUP_PATH${NC}"
echo -e "Type: ${GREEN}$BACKUP_TYPE${NC}"
echo -e "${BLUE}===========================================${NC}"

# Optional: Upload to cloud storage (uncomment and configure as needed)
# if [ "$CLOUD_BACKUP_ENABLED" = "true" ]; then
#     echo -e "${BLUE}Uploading to cloud storage...${NC}"
#     # AWS S3 example:
#     # aws s3 cp "$BACKUP_FILE" "s3://$S3_BUCKET/backups/"
#     # Google Cloud Storage example:
#     # gsutil cp "$BACKUP_FILE" "gs://$GCS_BUCKET/backups/"
#     echo -e "${GREEN}✓ Backup uploaded to cloud storage${NC}"
# fi

echo -e "${GREEN}Backup process completed!${NC}"
