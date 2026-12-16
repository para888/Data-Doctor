import pandas as pd

def remove_duplicate_rows(df: pd.DataFrame) -> tuple[pd.DataFrame, int]:
    duplicate_count = int(df.duplicated().sum())
    return df.drop_duplicates().reset_index(drop=True), duplicate_count
