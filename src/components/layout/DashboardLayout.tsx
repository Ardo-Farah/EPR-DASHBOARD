import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import { REPORTING_WEEK, DATA_TIMESTAMP } from "@/data/mockData";
import { Calendar, Clock } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
  breadcrumbs?: { label: string; to?: string }[];
}

const DashboardLayout = ({ children, breadcrumbs }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-60 min-h-screen">
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              {breadcrumbs?.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <span className="text-muted-foreground">/</span>}
                  {crumb.to ? (
                    <a href={crumb.to} className="text-primary hover:underline">{crumb.label}</a>
                  ) : (
                    <span className="text-foreground font-medium">{crumb.label}</span>
                  )}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {REPORTING_WEEK}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {DATA_TIMESTAMP}
              </span>
            </div>
          </div>
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
