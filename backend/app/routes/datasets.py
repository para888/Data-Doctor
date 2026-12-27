from pathlib import Path

import pandas as pd
from fastapi import APIRouter, File, HTTPException, Query, UploadFile

from backend.app.services.dataset_service import register_dataset, get_dataset
from ml.evaluation.quality import profile_dataframe


router = APIRouter(prefix="/datasets", tags=["datasets"])

ALLOWED = {".csv", ".xlsx", ".xls", ".json"}
MAX_UPLOAD_BYTES = 25 * 1024 * 1024


@router.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):
    filename = file.filename or "dataset"
    suffix = Path(filename).suffix.lower()

    if suffix not in ALLOWED:
        raise HTTPException(
            status_code=400,
            detail="Supported formats: CSV, XLSX, XLS and JSON."
        )

    content = await file.read()

    if not content:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="Maximum upload size is 25 MB.")

    try:
        return register_dataset(content, filename)
    except Exception as exc:
        raise HTTPException(
            status_code=400,
            detail=f"Could not read dataset: {exc}"
        ) from exc


@router.get("/{dataset_id}")
def dataset_profile(dataset_id: str):
    try:
        df, metadata = get_dataset(dataset_id)

        return {
            "dataset_id": dataset_id,
            "filename": metadata["filename"],
            **profile_dataframe(df)
        }

    except KeyError:
        raise HTTPException(status_code=404, detail="Dataset not found")


@router.get("/{dataset_id}/rows")
def get_dataset_rows(
    dataset_id: str,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=500)
):
    try:
        df, metadata = get_dataset(dataset_id)

        total_rows = len(df)
        total_columns = len(df.columns)

        start = (page - 1) * page_size
        end = start + page_size

        page_df = df.iloc[start:end]

        records = (
            page_df.astype(object)
            .where(pd.notna(page_df), None)
            .to_dict(orient="records")
        )

        columns = []

        for column in df.columns:
            columns.append({
                "name": str(column),
                "data_type": str(df[column].dtype),
                "null_count": int(df[column].isna().sum()),
                "unique_count": int(df[column].nunique())
            })

        return {
            "dataset_id": dataset_id,
            "filename": metadata["filename"],
            "total_rows": total_rows,
            "total_columns": total_columns,
            "page": page,
            "page_size": page_size,
            "total_pages": (total_rows + page_size - 1) // page_size,
            "returned_rows": len(records),
            "columns": columns,
            "records": records
        }

    except KeyError:
        raise HTTPException(status_code=404, detail="Dataset not found")


@router.get("/{dataset_id}/integrity")
def dataset_integrity(dataset_id: str):
    try:
        df, metadata = get_dataset(dataset_id)

        total_rows = len(df)
        total_columns = len(df.columns)

        null_counts = df.isna().sum()

        duplicate_count = int(df.duplicated().sum())

        column_details = []

        for column in df.columns:
            column_details.append({
                "column": str(column),
                "data_type": str(df[column].dtype),
                "null_count": int(null_counts[column]),
                "non_null_count": int(df[column].notna().sum()),
                "unique_count": int(df[column].nunique())
            })

        return {
            "dataset_id": dataset_id,
            "filename": metadata["filename"],
            "integrity": {
                "total_rows": total_rows,
                "total_columns": total_columns,
                "duplicate_rows": duplicate_count,
                "total_null_values": int(null_counts.sum()),
                "all_columns_available": len(df.columns) == total_columns,
                "data_loaded": True
            },
            "columns": column_details
        }

    except KeyError:
        raise HTTPException(status_code=404, detail="Dataset not found")