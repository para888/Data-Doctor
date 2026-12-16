from io import BytesIO
import json
import pandas as pd

SUPPORTED_EXTENSIONS = {".csv", ".xlsx", ".xls", ".json"}

def load_dataframe(content: bytes, filename: str) -> pd.DataFrame:
    name = filename.lower()
    stream = BytesIO(content)
    if name.endswith(".csv"):
        return pd.read_csv(stream)
    if name.endswith((".xlsx", ".xls")):
        return pd.read_excel(stream)
    if name.endswith(".json"):
        try:
            payload = json.loads(content.decode("utf-8-sig"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise ValueError("The JSON file is not valid UTF-8 JSON.") from exc
        return pd.json_normalize(payload if isinstance(payload, list) else payload)
    raise ValueError("Unsupported file type. Upload CSV, XLSX, XLS or JSON.")
