from __future__ import annotations
import argparse
import re
import sqlite3
from pathlib import Path

DATABASES = {"users": "data/users.db", "apcs": "data/apcs.db"}

def parse_args():
    parser = argparse.ArgumentParser(description="APCS database migration runner")
    parser.add_argument("--app-root", default=str(Path(__file__).resolve().parents[1]))
    return parser.parse_args()

def migration_files(folder: Path):
    if not folder.exists():
        return []
    result = []
    for path in folder.glob("*.sql"):
        match = re.match(r"^(\d+)_.*\.sql$", path.name, re.IGNORECASE)
        if match:
            result.append((int(match.group(1)), path))
    return sorted(result, key=lambda item: (item[0], item[1].name))

def ensure_meta_table(conn):
    conn.execute(
        "CREATE TABLE IF NOT EXISTS schema_migrations ("
        "id INTEGER PRIMARY KEY, filename TEXT NOT NULL UNIQUE, "
        "applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"
    )

def apply_migrations(db_path: Path, migration_folder: Path):
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        ensure_meta_table(conn)
        applied = {row[0] for row in conn.execute("SELECT id FROM schema_migrations")}
        for migration_id, migration_file in migration_files(migration_folder):
            if migration_id in applied:
                continue
            sql = migration_file.read_text(encoding="utf-8")
            with conn:
                conn.executescript(sql)
                conn.execute(
                    "INSERT INTO schema_migrations (id, filename) VALUES (?, ?)",
                    (migration_id, migration_file.name),
                )

def main():
    args = parse_args()
    root = Path(args.app_root).resolve()
    migrations_root = root / "migrations"
    for relative_db, folder_name in [(DATABASES["users"], "users"), (DATABASES["apcs"], "apcs")]:
        apply_migrations(root / relative_db, migrations_root / folder_name)
    print("Database migrations completed successfully.")

if __name__ == "__main__":
    main()