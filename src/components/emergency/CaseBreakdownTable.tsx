import type { CountyData } from "@/api/types";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

interface CaseBreakdownTableProps {
  data: CountyData[];
}

const CaseBreakdownTable = ({ data }: CaseBreakdownTableProps) => {
  const statusColor = (s: string) =>
    s === "active" ? "bg-destructive/10 text-destructive" : s === "monitoring" ? "bg-warning/10 text-warning" : "bg-success/10 text-success";

  return (
    <div className="bg-card border border-border rounded-lg p-5 shadow-card">
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Case Breakdown by County</h3>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">County</TableHead>
              <TableHead className="text-xs text-right">Cases</TableHead>
              <TableHead className="text-xs text-right">Confirmed</TableHead>
              <TableHead className="text-xs text-right">Suspected</TableHead>
              <TableHead className="text-xs text-right">Deaths</TableHead>
              <TableHead className="text-xs text-right">CFR %</TableHead>
              <TableHead className="text-xs">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.county}>
                <TableCell className="text-sm font-medium">{row.county}</TableCell>
                <TableCell className="text-sm text-right">{row.cases}</TableCell>
                <TableCell className="text-sm text-right">{row.confirmed}</TableCell>
                <TableCell className="text-sm text-right">{row.suspected}</TableCell>
                <TableCell className="text-sm text-right">{row.deaths}</TableCell>
                <TableCell className="text-sm text-right">{row.cfr > 0 ? `${row.cfr}%` : "—"}</TableCell>
                <TableCell>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusColor(row.status)}`}>
                    {row.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CaseBreakdownTable;
