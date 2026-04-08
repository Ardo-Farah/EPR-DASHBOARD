import { useState, useCallback } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Upload, FileSpreadsheet, AlertTriangle, CheckCircle,
  X, Loader2, Send, ClipboardCheck,
} from "lucide-react";
import { useUpload, validateCSVHeaders } from "@/hooks/useUpload";
import type { UploadDataType } from "@/hooks/useUpload";
import { REQUIRED_COLUMNS } from "@/api/upload";

interface ParsedRow {
  [key: string]: string;
}

const DATA_TYPE_OPTIONS: { value: UploadDataType; label: string; description: string }[] = [
  {
    value: "outbreak",
    label: "Disease Outbreak",
    description: `Required columns: ${REQUIRED_COLUMNS.outbreak.join(", ")}`,
  },
  {
    value: "flood",
    label: "Flood Impact",
    description: `Required columns: ${REQUIRED_COLUMNS.flood.join(", ")}`,
  },
];

const DataUpload = () => {
  const [dataType, setDataType] = useState<UploadDataType>("outbreak");
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<ParsedRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const { mutate: submitUpload, isPending, isSuccess, isError, error, reset } = useUpload();

  const parseCSV = (text: string) => {
    const lines = text.trim().split("\n");
    if (lines.length < 2) return;
    const hdrs = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
    setHeaders(hdrs);
    const rows = lines.slice(1).map((line) => {
      const values = line.split(",").map((v) => v.trim().replace(/"/g, ""));
      const row: ParsedRow = {};
      hdrs.forEach((h, i) => (row[h] = values[i] || ""));
      return row;
    });
    setData(rows);
  };

  const handleFile = useCallback((f: File) => {
    reset();
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) parseCSV(text);
    };
    reader.readAsText(f);
  }, [reset]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleClear = () => {
    setFile(null);
    setData([]);
    setHeaders([]);
    reset();
  };

  // ── Validation ────────────────────────────────────────────────────────────
  const missingColumns = file ? validateCSVHeaders(headers, dataType) : [];
  const missingValues = data.reduce(
    (count, row) => count + Object.values(row).filter((v) => !v).length,
    0,
  );
  const duplicates = data.length - new Set(data.map((r) => JSON.stringify(r))).size;
  const canSubmit = file && data.length > 0 && missingColumns.length === 0 && !isPending && !isSuccess;

  const buildWarnings = (): string[] => {
    const w: string[] = [];
    if (missingValues > 0) w.push(`${missingValues} missing values across all fields`);
    if (duplicates > 0) w.push(`${duplicates} duplicate rows detected`);
    return w;
  };

  const handleSubmit = () => {
    if (!file || !canSubmit) return;
    submitUpload({
      file,
      dataType,
      rowCount: data.length,
      warnings: buildWarnings(),
    });
  };

  return (
    <DashboardLayout breadcrumbs={[{ label: "Overview", to: "/" }, { label: "Data Upload" }]}>
      <div className="space-y-6 animate-fade-in max-w-5xl">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Data Upload</h2>
          <p className="text-sm text-muted-foreground">
            Upload a CSV file to preview, validate, and submit for review
          </p>
        </div>

        {/* Data Type Selector */}
        <div className="bg-card border border-border rounded-lg p-5 shadow-card">
          <h3 className="text-sm font-semibold text-card-foreground mb-3">Select Data Type</h3>
          <div className="grid grid-cols-2 gap-3">
            {DATA_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => { setDataType(opt.value); handleClear(); }}
                className={`text-left rounded-md border p-3 transition-colors ${
                  dataType === opt.value
                    ? "border-primary bg-primary/5"
                    : "border-border bg-muted/30 hover:border-primary/40"
                }`}
              >
                <p className={`text-sm font-medium ${dataType === opt.value ? "text-primary" : "text-card-foreground"}`}>
                  {opt.label}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{opt.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Drop Zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-10 text-center transition-colors ${
            dragOver ? "border-primary bg-primary/5" : "border-border bg-card"
          }`}
        >
          <Upload className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
          <p className="text-sm text-card-foreground mb-1">
            Drag & drop a CSV file here, or{" "}
            <label className="text-primary cursor-pointer hover:underline">
              browse
              <input
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
            </label>
          </p>
          <p className="text-xs text-muted-foreground">Supports CSV files only</p>
        </div>

        {/* Success banner */}
        {isSuccess && (
          <div className="flex items-start gap-3 rounded-lg border border-success/30 bg-success/5 p-4">
            <ClipboardCheck className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-success">File submitted for review</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Your file has been uploaded and queued. It will be published to the dashboard once approved.
              </p>
            </div>
          </div>
        )}

        {/* Upload error banner */}
        {isError && (
          <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-destructive">Upload failed</p>
              <p className="text-xs text-muted-foreground mt-0.5">{error?.message}</p>
            </div>
          </div>
        )}

        {file && (
          <>
            {/* File Info */}
            <div className="bg-card border border-border rounded-lg p-4 shadow-card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB · {data.length} rows · {headers.length} columns
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={handleClear}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Missing columns error */}
            {missingColumns.length > 0 && (
              <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-destructive">Missing required columns</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    The following columns are required for{" "}
                    <strong>{DATA_TYPE_OPTIONS.find((o) => o.value === dataType)?.label}</strong> uploads:{" "}
                    <span className="font-mono">{missingColumns.join(", ")}</span>
                  </p>
                </div>
              </div>
            )}

            {/* Data Quality */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 shadow-card flex items-center gap-3">
                {missingColumns.length > 0 ? (
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-success" />
                )}
                <div>
                  <p className="text-sm font-medium text-card-foreground">
                    {missingColumns.length === 0 ? "All required columns present" : `${missingColumns.length} columns missing`}
                  </p>
                  <p className="text-xs text-muted-foreground">Header validation</p>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-card flex items-center gap-3">
                {missingValues > 0 ? (
                  <AlertTriangle className="w-5 h-5 text-warning" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-success" />
                )}
                <div>
                  <p className="text-sm font-medium text-card-foreground">{missingValues} missing values</p>
                  <p className="text-xs text-muted-foreground">Across all fields</p>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-card flex items-center gap-3">
                {duplicates > 0 ? (
                  <AlertTriangle className="w-5 h-5 text-warning" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-success" />
                )}
                <div>
                  <p className="text-sm font-medium text-card-foreground">{duplicates} duplicate rows</p>
                  <p className="text-xs text-muted-foreground">Exact row matches</p>
                </div>
              </div>
            </div>

            {/* Field Mapping */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-3">Field Mapping</h3>
              <div className="grid grid-cols-4 gap-3">
                {headers.map((h) => {
                  const lh = h.toLowerCase();
                  const required = REQUIRED_COLUMNS[dataType].includes(lh);
                  const mapped = lh.includes("date") || lh.includes("week")
                    ? "Date / Week"
                    : lh.includes("county") ? "County"
                    : lh.includes("case") ? "Cases"
                    : lh.includes("death") ? "Deaths"
                    : lh.includes("confirm") ? "Confirmed"
                    : lh.includes("suspect") ? "Suspected"
                    : lh.includes("affect") ? "Affected"
                    : lh.includes("displac") ? "Displaced"
                    : lh.includes("facilit") ? "Facilities"
                    : "Other";
                  return (
                    <div
                      key={h}
                      className={`flex items-center justify-between rounded-md px-3 py-2 ${
                        required ? "bg-primary/5 border border-primary/20" : "bg-muted"
                      }`}
                    >
                      <span className="text-xs text-card-foreground font-medium">{h}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${
                        required ? "bg-primary/10 text-primary" : "bg-muted-foreground/10 text-muted-foreground"
                      }`}>
                        {mapped}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Preview Table */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-3">
                Data Preview <span className="text-muted-foreground font-normal">(first 20 rows)</span>
              </h3>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {headers.map((h) => (
                        <TableHead key={h} className="text-xs">{h}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.slice(0, 20).map((row, i) => (
                      <TableRow key={i}>
                        {headers.map((h) => (
                          <TableCell
                            key={h}
                            className={`text-xs ${!row[h] ? "text-destructive italic" : ""}`}
                          >
                            {row[h] || "missing"}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-center justify-between pt-2 pb-6">
              <p className="text-xs text-muted-foreground">
                {missingColumns.length > 0
                  ? "Fix the missing columns above before submitting."
                  : "File will be queued for manual review before being published to the dashboard."}
              </p>
              <Button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="gap-2"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Uploading…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit for Review
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DataUpload;
