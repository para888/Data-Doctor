import pandas as pd

def iqr_bounds(series: pd.Series) -> tuple[float, float]:
    q1, q3 = series.quantile([0.25, 0.75])
    spread = q3 - q1
    return float(q1 - 1.5 * spread), float(q3 + 1.5 * spread)

def handle_outliers(df: pd.DataFrame, columns: list[str], strategy: str) -> pd.DataFrame:
    result = df.copy()
    if strategy == "none": return result
    selected = columns or result.select_dtypes(include="number").columns.tolist()
    for column in selected:
        if column not in result.columns or not pd.api.types.is_numeric_dtype(result[column]): continue
        low, high = iqr_bounds(result[column].dropna())
        if strategy == "iqr_cap": result[column] = result[column].clip(lower=low, upper=high)
        elif strategy == "iqr_remove": result = result[result[column].between(low, high) | result[column].isna()]
    return result.reset_index(drop=True)
