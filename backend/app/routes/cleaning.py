from fastapi import APIRouter, HTTPException
from backend.app.schemas.cleaning import CleaningOptions
from backend.app.services.cleaning_service import preview_cleaning

router = APIRouter(prefix="/cleaning", tags=["cleaning"])

@router.post("/{dataset_id}/preview")
def cleaning_preview(dataset_id: str, options: CleaningOptions):
    try: return preview_cleaning(dataset_id, options.model_dump())
    except KeyError as exc: raise HTTPException(404, str(exc)) from exc
