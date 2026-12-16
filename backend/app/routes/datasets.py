from fastapi import APIRouter, File, HTTPException, UploadFile
from backend.app.services.dataset_service import register_dataset, get_dataset
from ml.evaluation.quality import profile_dataframe

router = APIRouter(prefix="/datasets", tags=["datasets"])
ALLOWED = {".csv", ".xlsx", ".xls", ".json"}
MAX_UPLOAD_BYTES = 25 * 1024 * 1024

@router.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):
    filename = file.filename or "dataset"
    suffix = __import__("pathlib").Path(filename).suffix.lower()
    if suffix not in ALLOWED: raise HTTPException(400, "Supported formats: CSV, XLSX, XLS and JSON.")
    content = await file.read()
    if not content: raise HTTPException(400, "The uploaded file is empty.")
    if len(content) > MAX_UPLOAD_BYTES: raise HTTPException(413, "Maximum upload size is 25 MB.")
    try: return register_dataset(content, filename)
    except Exception as exc: raise HTTPException(400, f"Could not read dataset: {exc}") from exc

@router.get("/{dataset_id}")
def dataset_profile(dataset_id: str):
    try:
        df, metadata = get_dataset(dataset_id)
        return {"dataset_id": dataset_id, "filename": metadata["filename"], **profile_dataframe(df)}
    except KeyError as exc: raise HTTPException(404, str(exc)) from exc
