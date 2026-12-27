from pathlib import Path
from uuid import uuid4

import pandas as pd

from ml.preprocessing.loader import load_dataframe
from ml.evaluation.quality import profile_dataframe


STORAGE_DIR = Path(__file__).resolve().parents[2] / "storage"
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

_DATASETS: dict[str, pd.DataFrame] = {}
_METADATA: dict[str, dict] = {}


def register_dataset(content: bytes, filename: str) -> dict:
    df = load_dataframe(content, filename)

    dataset_id = str(uuid4())
    safe_name = Path(filename).name

    stored_path = STORAGE_DIR / f"{dataset_id}_{safe_name}"
    stored_path.write_bytes(content)

    _DATASETS[dataset_id] = df

    _METADATA[dataset_id] = {
        "filename": safe_name,
        "storage_path": str(stored_path)
    }

    return {
        "dataset_id": dataset_id,
        "filename": safe_name,
        **profile_dataframe(df)
    }


def get_dataset(dataset_id: str) -> tuple[pd.DataFrame, dict]:

    # Return cached dataset if available
    if dataset_id in _DATASETS:
        return (
            _DATASETS[dataset_id].copy(),
            _METADATA[dataset_id]
        )

    # Search persistent storage after restart
    matching_files = list(STORAGE_DIR.glob(f"{dataset_id}_*"))

    if not matching_files:
        raise KeyError("Dataset not found")

    stored_path = matching_files[0]
    filename = stored_path.name[len(dataset_id) + 1:]

    try:
        content = stored_path.read_bytes()
        df = load_dataframe(content, filename)
    except Exception as exc:
        raise ValueError(f"Could not reload dataset: {exc}") from exc

    metadata = {
        "filename": filename,
        "storage_path": str(stored_path)
    }

    # Cache it again for subsequent requests
    _DATASETS[dataset_id] = df
    _METADATA[dataset_id] = metadata

    return df.copy(), metadata