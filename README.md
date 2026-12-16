# Data Doctor

Data Doctor is organized as a React + Vite frontend, FastAPI backend, modular Python data-cleaning layer, and MySQL schema. The existing landing page, workspace layout, UI components, styles, animations and sample screens were carried over from the uploaded project. Lovable-specific build/runtime integrations were removed.

## Project structure

```text
Data-Doctor/
├── frontend/       # React, Vite, TanStack Router, existing UI
├── backend/        # FastAPI routes, schemas, services and DB setup
├── ml/             # reusable preprocessing and cleaning modules
├── database/       # MySQL schema
├── README.md
└── .gitignore
```

## Run locally

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

### 2. Backend

Use Python 3.10+ (3.11 recommended). From the project root:

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs
Health: http://localhost:8000/api/health

### 3. MySQL

Run `database/schema.sql` in MySQL Workbench or the MySQL CLI. Copy `backend/.env.example` to `backend/.env`, set `DATABASE_URL`, and load environment variables before starting the API.

**Current implementation note:** upload, dataset profiling and cleaning preview endpoints are implemented. Uploaded files and in-memory dataframe handles are local to the running API process; uploaded data is not yet persisted through SQLAlchemy, and restarting the API clears the active dataset registry. The SQLAlchemy model and MySQL schema are prepared for the next integration step. The frontend's existing dashboard/workspace remains clearly labeled sample/demo content until its screens are connected to these APIs.

## API endpoints

- `GET /api/health` — API health check
- `POST /api/datasets/upload` — upload CSV, XLSX, XLS or JSON (25 MB max)
- `GET /api/datasets/{dataset_id}` — inspect dataset profile
- `POST /api/cleaning/{dataset_id}/preview` — preview cleaning without changing the original

Cleaning preview options include `missing_strategy` (`none`, `drop_rows`, `mean`, `median`, `mode`, `constant`), `remove_duplicates`, `outlier_strategy` (`none`, `iqr_cap`, `iqr_remove`) and optional `outlier_columns`.

## Design preservation

The current landing page and workspace visuals were retained. Lovable error reporting, Lovable Vite config, TanStack Start SSR wrappers and `.lovable` metadata were removed; routing now runs as a standard Vite SPA.
