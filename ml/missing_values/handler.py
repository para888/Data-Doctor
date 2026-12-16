import pandas as pd

def handle_missing_values(df: pd.DataFrame, strategy: str, fill_value=None) -> pd.DataFrame:
    result = df.copy()
    if strategy == "none": return result
    if strategy == "drop_rows": return result.dropna().reset_index(drop=True)
    for column in result.columns:
        if not result[column].isna().any(): continue
        series = result[column]
        if strategy == "mean" and pd.api.types.is_numeric_dtype(series): value = series.mean()
        elif strategy == "median" and pd.api.types.is_numeric_dtype(series): value = series.median()
        elif strategy == "mode":
            modes = series.mode(dropna=True); value = modes.iloc[0] if not modes.empty else fill_value
        elif strategy == "constant": value = fill_value if fill_value is not None else "Unknown"
        else: continue
        result[column] = series.fillna(value)
    return result
