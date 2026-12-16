from pydantic import BaseModel, ConfigDict
from typing import Any

class DatasetProfile(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    dataset_id: str
    filename: str
    rows: int
    columns: int
    column_names: list[str]
    missing_cells: int
    duplicate_rows: int
    memory_bytes: int
    preview: list[dict[str, Any]]
