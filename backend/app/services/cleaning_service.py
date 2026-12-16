from ml.cleaning.pipeline import clean_dataframe
from ml.evaluation.quality import profile_dataframe
from .dataset_service import get_dataset

def preview_cleaning(dataset_id: str, options: dict) -> dict:
    original, metadata = get_dataset(dataset_id)
    cleaned, changes = clean_dataframe(original, options)
    return {"dataset_id": dataset_id, "filename": metadata["filename"], "changes": changes, "before": profile_dataframe(original), "after": profile_dataframe(cleaned), "preview": cleaned.head(10).astype(object).where(cleaned.head(10).notna(), None).to_dict(orient="records"), "original_preserved": True}
