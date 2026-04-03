import { useState, useCallback } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Upload, FileSpreadsheet, AlertTriangle, CheckCircle, X } from "lucide-react";

interface ParsedRow {
  [key: string]: string;
}

const DataUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<ParsedRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);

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
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) parseCSV(text);
    };
    reader.readAsText(f);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const missingValues = data.reduce((count, row) => {
    return count + Object.values(row).filter((v) => !v || v === "").length;
  }, 0);

  const duplicates = data.length - new Set(data.map((r) => JSON.stringify(r))).size;

  return (
    <DashboardLayout breadcrumbs={[{ label: "Overview", to: "/" }, { label: "Data Upload" }]}>
      <div className="space-y-6 animate-fade-in max-w-5xl">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Data Upload</h2>
          <p className="text-sm text-muted-foreground">Upload CSV files to preview and validate data</p>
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
                accept=".csv,.xlsx,.xls"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
            </label>
          </p>
          <p className="text-xs text-muted-foreground">Supports CSV files</p>
        </div>

        {file && (
          <>
            {/* File Info */}
            <div className="bg-card border border-border rounded-lg p-4 shadow-card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB · {data.length} rows · {headers.length} columns</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => { setFile(null); setData([]); setHeaders([]); }}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Data Quality */}
            <div className="grid grid-cols-3 gap-4">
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
              <div className="bg-card border border-border rounded-lg p-4 shadow-card flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-success" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">{headers.length} fields detected</p>
                  <p className="text-xs text-muted-foreground">{headers.slice(0, 3).join(", ")}{headers.length > 3 ? "…" : ""}</p>
                </div>
              </div>
            </div>

            {/* Field Mapping */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-3">Field Mapping</h3>
              <div className="grid grid-cols-4 gap-3">
                {headers.map((h) => {
                  const lh = h.toLowerCase();
                  const mapped = lh.includes("date") ? "Date" : lh.includes("county") ? "County" : lh.includes("case") ? "Cases" : lh.includes("death") ? "Deaths" : "Other";
                  return (
                    <div key={h} className="flex items-center justify-between bg-muted rounded-md px-3 py-2">
                      <span className="text-xs text-card-foreground font-medium">{h}</span>
                      <span className="text-[10px] text-primary font-medium bg-primary/10 px-2 py-0.5 rounded">{mapped}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Preview Table */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-3">Data Preview (first 20 rows)</h3>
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
                          <TableCell key={h} className={`text-xs ${!row[h] ? "text-destructive italic" : ""}`}>
                            {row[h] || "missing"}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DataUpload;
