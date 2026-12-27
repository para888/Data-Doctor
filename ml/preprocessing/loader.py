from io import BytesIO
import json
from pathlib import Path

import pandas as pd


SUPPORTED_EXTENSIONS = {".csv", ".xlsx", ".xls", ".json"}


def load_dataframe(content: bytes, filename: str) -> pd.DataFrame:
    extension = Path(filename).suffix.lower()

    if extension not in SUPPORTED_EXTENSIONS:
        raise ValueError(
            "Unsupported file type. Upload CSV, XLSX, XLS or JSON."
        )

    if not content:
        raise ValueError("The uploaded file is empty.")

    stream = BytesIO(content)

    # CSV loading with encoding fallback
    if extension == ".csv":
        try:
            try:
                df = pd.read_csv(stream, encoding="utf-8-sig")
            except UnicodeDecodeError:
                stream.seek(0)
                df = pd.read_csv(stream, encoding="cp1252")

        except pd.errors.EmptyDataError as exc:
            raise ValueError("The CSV file contains no data.") from exc

        except pd.errors.ParserError as exc:
            raise ValueError("The CSV file has an invalid structure.") from exc

    # Excel loading
    elif extension in {".xlsx", ".xls"}:
        try:
            df = pd.read_excel(stream)
        except Exception as exc:
            raise ValueError(f"Could not read Excel file: {exc}") from exc

    # JSON loading
    elif extension == ".json":
        try:
            payload = json.loads(content.decode("utf-8-sig"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise ValueError("The JSON file is not valid UTF-8 JSON.") from exc

        if isinstance(payload, list):
            records = payload

        elif isinstance(payload, dict):
            # Detect a dictionary containing an array of records
            record_key = next(
                (
                    key for key, value in payload.items()
                    if isinstance(value, list)
                    and all(isinstance(item, dict) for item in value)
                ),
                None
            )

            if record_key is not None:
                records = payload[record_key]
            else:
                records = [payload]

        else:
            raise ValueError(
                "JSON must contain an object or an array of objects."
            )

        if not records:
            raise ValueError("The JSON file contains no records.")

        if not all(isinstance(record, dict) for record in records):
            raise ValueError(
                "JSON arrays must contain objects representing records."
            )

        df = pd.json_normalize(records)

    # Common validation
    if df.empty:
        raise ValueError("The uploaded dataset contains no records.")

    if len(df.columns) == 0:
        raise ValueError("The uploaded dataset contains no columns.")

    if df.columns.duplicated().any():
        raise ValueError("The dataset contains duplicate column names.")

    return df