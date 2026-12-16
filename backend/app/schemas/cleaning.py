from pydantic import BaseModel, Field
from typing import Literal

class CleaningOptions(BaseModel):
    missing_strategy: Literal["none", "drop_rows", "mean", "median", "mode", "constant"] = "none"
    fill_value: str | float | int | None = None
    remove_duplicates: bool = False
    outlier_strategy: Literal["none", "iqr_cap", "iqr_remove"] = "none"
    outlier_columns: list[str] = Field(default_factory=list)
