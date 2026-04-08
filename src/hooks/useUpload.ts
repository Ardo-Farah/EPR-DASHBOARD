import { useMutation } from "@tanstack/react-query";
import { uploadCSV, validateCSVHeaders } from "@/api/upload";
import type { UploadDataType } from "@/api/upload";
import type { UploadResponse } from "@/api/types";

interface UploadPayload {
  file: File;
  dataType: UploadDataType;
  rowCount: number;
  warnings: string[];
}

export function useUpload() {
  return useMutation<UploadResponse, Error, UploadPayload>({
    mutationFn: ({ file, dataType, rowCount, warnings }) =>
      uploadCSV(file, dataType, rowCount, warnings),
  });
}

export { validateCSVHeaders };
export type { UploadDataType };
