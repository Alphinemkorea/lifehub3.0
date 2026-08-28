# LifeHub 2.0 Database Migrations

This directory holds database migrations for LifeHub 2.0 (managed via Flask-Migrate / Alembic).

## Usage Commands

1. **Initialize migrations repository**:
   ```bash
   flask db init
   ```

2. **Generate a migration**:
   ```bash
   flask db migrate -m "Initial LifeHub Schema"
   ```

3. **Apply migration**:
   ```bash
   flask db upgrade
   ```
