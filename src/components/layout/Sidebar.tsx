import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Bug, Droplets, CloudRain, Upload, Activity } from "lucide-react";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/emergency/mpox", label: "Mpox", icon: Bug },
  { to: "/emergency/measles", label: "Measles", icon: Activity },
  { to: "/emergency/cholera", label: "Cholera", icon: Droplets },
  { to: "/floods", label: "Floods", icon: CloudRain },
  { to: "/data-upload", label: "Data Upload", icon: Upload },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-60 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sidebar-accent flex items-center justify-center">
            <Activity className="w-4 h-4 text-sidebar-primary" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-sidebar-primary">Kenya PHE</h1>
            <p className="text-[10px] text-sidebar-muted">Public Health Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              }`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-sidebar-border">
        <p className="text-[10px] text-sidebar-muted text-center">
          Kenya Ministry of Health
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
