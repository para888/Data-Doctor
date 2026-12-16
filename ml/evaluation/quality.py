import pandas as pd

def profile_dataframe(df: pd.DataFrame) -> dict:
    return {
        "rows": int(len(df)), "columns": int(len(df.columns)),
        "column_names": [str(c) for c in df.columns],
        "missing_cells": int(df.isna().sum().sum()),
        "duplicate_rows": int(df.duplicated().sum()),
        "memory_bytes": int(df.memory_usage(index=True, deep=True).sum()),
        "preview": df.head(10).astype(object).where(pd.notna(df.head(10)), None).to_dict(orient="records"),
    }

def calculate_quality_score(df: pd.DataFrame) -> dict:
    """Transparent baseline completeness/uniqueness score; not a domain accuracy score."""
    total_cells = max(int(df.size), 1)
    completeness = 100.0 * (1 - int(df.isna().sum().sum()) / total_cells)
    uniqueness = 100.0 * (1 - int(df.duplicated().sum()) / max(len(df), 1))
    return {"completeness": round(completeness, 2), "uniqueness": round(uniqueness, 2), "score": round((completeness+uniqueness)/2, 2), "note": "Baseline score uses completeness and duplicate-row rate only; configure domain rules for accuracy, timeliness, consistency and relevance."}
