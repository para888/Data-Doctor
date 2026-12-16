from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.routes import datasets, cleaning

app = FastAPI(title="DataDoctor API", version="1.0.0", description="Dataset profiling and explainable cleaning preview API")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
app.include_router(datasets.router, prefix="/api")
app.include_router(cleaning.router, prefix="/api")

@app.get("/api/health", tags=["health"])
def health(): return {"status": "ok", "service": "DataDoctor API"}
