import pandas as pd
from ml.missing_values.handler import handle_missing_values
from ml.duplicates.handler import remove_duplicate_rows
from ml.outliers.detector import handle_outliers

def clean_dataframe(df: pd.DataFrame, options: dict) -> tuple[pd.DataFrame, dict]:
    original_rows = len(df)
    result = handle_missing_values(df, options.get("missing_strategy", "none"), options.get("fill_value"))
    duplicates_removed = 0
    if options.get("remove_duplicates"):
        result, duplicates_removed = remove_duplicate_rows(result)
    result = handle_outliers(result, options.get("outlier_columns", []), options.get("outlier_strategy", "none"))
    return result, {"original_rows": original_rows, "cleaned_rows": len(result), "rows_changed": original_rows-len(result), "duplicates_removed": duplicates_removed, "missing_cells_before": int(df.isna().sum().sum()), "missing_cells_after": int(result.isna().sum().sum())}
