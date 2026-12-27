import pandas as pd


def profile_dataframe(df: pd.DataFrame) -> dict:
    total_rows = len(df)
    total_columns = len(df.columns)
    total_cells = total_rows * total_columns

    missing_per_column = df.isna().sum()
    duplicate_rows = int(df.duplicated().sum())

    columns = []

    for column in df.columns:
        series = df[column]
        null_count = int(series.isna().sum())

        columns.append({
            "column": str(column),
            "data_type": str(series.dtype),
            "null_count": null_count,
            "non_null_count": int(series.notna().sum()),
            "missing_percentage": round(
                (null_count / max(total_rows, 1)) * 100, 2
            ),
            "unique_count": int(series.nunique()),
            "is_empty": bool(series.isna().all())
        })

    return {
        "rows": int(total_rows),
        "columns": int(total_columns),
        "column_names": [str(c) for c in df.columns],
        "missing_cells": int(missing_per_column.sum()),
        "missing_percentage": round(
            (int(missing_per_column.sum()) / max(total_cells, 1)) * 100, 2
        ),
        "duplicate_rows": duplicate_rows,
        "duplicate_percentage": round(
            (duplicate_rows / max(total_rows, 1)) * 100, 2
        ),
        "empty_columns": [
            str(column)
            for column in df.columns
            if df[column].isna().all()
        ],
        "memory_bytes": int(
            df.memory_usage(index=True, deep=True).sum()
        ),
        "preview": (
            df.head(10)
            .astype(object)
            .where(pd.notna(df.head(10)), None)
            .to_dict(orient="records")
        ),
        "column_details": columns
    }


def calculate_quality_score(df: pd.DataFrame) -> dict:
    """Calculate baseline completeness and uniqueness scores."""

    total_cells = max(int(df.size), 1)
    total_rows = max(len(df), 1)

    missing_cells = int(df.isna().sum().sum())
    duplicate_rows = int(df.duplicated().sum())

    completeness = 100.0 * (
        1 - missing_cells / total_cells
    )

    uniqueness = 100.0 * (
        1 - duplicate_rows / total_rows
    )

    score = (completeness + uniqueness) / 2

    return {
        "completeness": round(completeness, 2),
        "uniqueness": round(uniqueness, 2),
        "score": round(score, 2),
        "note": (
            "Baseline score uses completeness and duplicate-row rate only. "
            "It does not measure domain accuracy, timeliness, "
            "consistency or relevance."
        )
    }