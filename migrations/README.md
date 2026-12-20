# APCS Database Migrations

更新資料庫結構時，不要直接修改或覆蓋學生現有的 data/users.db、data/apcs.db。

請依資料庫建立 migration：

- migrations/users/001_add_xxx.sql
- migrations/apcs/001_add_xxx.sql

編號必須遞增。Updater 會在更新程式後自動執行尚未套用的 migration。

每次更新前，Updater 會先把 data/ 與目前程式備份到：

backup/YYYYMMDD_HHMMSS/

如果 migration 失敗，Updater 會還原該次備份。