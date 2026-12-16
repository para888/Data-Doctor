const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) { super(message); this.name = "ApiError"; }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const body = await response.json(); message = body.detail ?? body.message ?? message; } catch { /* response was not JSON */ }
    throw new ApiError(message, response.status);
  }
  return response.json() as Promise<T>;
}

export type DatasetProfile = {
  dataset_id: string; filename: string; rows: number; columns: number;
  column_names: string[]; missing_cells: number; duplicate_rows: number;
  memory_bytes: number; preview: Record<string, unknown>[];
};

export const api = {
  health: () => request<{ status: string; service: string }>("/health"),
  uploadDataset: (file: File) => {
    const form = new FormData(); form.append("file", file);
    return request<DatasetProfile>("/datasets/upload", { method: "POST", body: form });
  },
  getDataset: (datasetId: string) => request<DatasetProfile>(`/datasets/${encodeURIComponent(datasetId)}`),
  previewCleaning: (datasetId: string, options: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/cleaning/${encodeURIComponent(datasetId)}/preview`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(options),
    }),
};
