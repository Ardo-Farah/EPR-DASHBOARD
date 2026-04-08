import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { UploadResponse } from "./types";

export type UploadDataType = "outbreak" | "flood";

/**
 * Required CSV columns per data type.
 * Validation runs client-side before the file is sent to Supabase.
 */
export const REQUIRED_COLUMNS: Record<UploadDataType, string[]> = {
  outbreak: ["epi_week", "county", "cases", "confirmed", "suspected", "deaths"],
  flood: ["county", "deaths", "affected", "displaced", "health_facilities_damaged"],
};

/**
 * Validate that all required columns are present in the CSV headers.
 * Returns a list of missing column names (empty array = valid).
 */
export function validateCSVHeaders(
  headers: string[],
  dataType: UploadDataType,
): string[] {
  const normalised = headers.map((h) => h.trim().toLowerCase());
  return REQUIRED_COLUMNS[dataType].filter((col) => !normalised.includes(col));
}

/**
 * Upload a CSV file to Supabase Storage and queue it for manual review.
 *
 * Storage bucket:  csv-uploads   (must be created in your Supabase project)
 * Queue table:     upload_queue  { id, file_name, data_type, storage_key,
 *                                  row_count, status, uploaded_at, warnings }
 */
export async function uploadCSV(
  file: File,
  dataType: UploadDataType,
  rowCount: number,
  warnings: string[],
): Promise<UploadResponse> {
  if (!isSupabaseConfigured) {
    // In dev/mock mode, simulate a successful queue submission
    return {
      success: true,
      message:
        "File queued for review (mock mode — Supabase not yet configured).",
      rowsReceived: rowCount,
      warnings,
      queueId: "mock-queue-id",
    };
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const storageKey = `${dataType}/${timestamp}_${file.name}`;

  // 1. Upload the raw file to Supabase Storage
  const { error: storageError } = await supabase.storage
    .from("csv-uploads")
    .upload(storageKey, file, { contentType: "text/csv", upsert: false });

  if (storageError) {
    throw new Error(`Storage upload failed: ${storageError.message}`);
  }

  // 2. Insert a queue record for manual review
  const { data: queueRow, error: queueError } = await supabase
    .from("upload_queue")
    .insert({
      file_name: file.name,
      data_type: dataType,
      storage_key: storageKey,
      row_count: rowCount,
      status: "pending_review",
      warnings,
    })
    .select("id")
    .single();

  if (queueError) {
    throw new Error(`Failed to create queue record: ${queueError.message}`);
  }

  return {
    success: true,
    message:
      "File uploaded and queued for review. It will be published once approved.",
    rowsReceived: rowCount,
    warnings,
    queueId: queueRow.id as string,
  };
}
