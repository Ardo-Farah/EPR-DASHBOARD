import { emergencies } from "@/data/mockData";

const KenyaMapOverview = () => {
  // Simplified Kenya county regions with approximate positions
  const countyPositions: Record<string, { x: number; y: number }> = {
    Nairobi: { x: 185, y: 260 },
    Mombasa: { x: 220, y: 320 },
    Kisumu: { x: 120, y: 220 },
    Nakuru: { x: 155, y: 210 },
    Garissa: { x: 260, y: 230 },
    Turkana: { x: 140, y: 80 },
    Mandera: { x: 300, y: 100 },
    Wajir: { x: 290, y: 170 },
    Marsabit: { x: 230, y: 120 },
    Kilifi: { x: 230, y: 290 },
    "Tana River": { x: 240, y: 260 },
    Kiambu: { x: 175, y: 245 },
    Machakos: { x: 200, y: 270 },
    Kajiado: { x: 170, y: 290 },
    Bungoma: { x: 105, y: 195 },
    "Trans Nzoia": { x: 115, y: 185 },
    "Uasin Gishu": { x: 130, y: 195 },
    Nyeri: { x: 175, y: 225 },
    Samburu: { x: 185, y: 150 },
    Isiolo: { x: 210, y: 170 },
    Kwale: { x: 210, y: 330 },
    Busia: { x: 100, y: 210 },
    Siaya: { x: 110, y: 215 },
  };

  // Collect affected counties with their type
  const affectedCounties = new Map<string, string>();
  
  // Simple representation — mark counties by emergency type
  const outbreakCounties = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Garissa", "Wajir", "Mandera", "Turkana", "Marsabit", "Kiambu", "Machakos"];
  const floodCounties = ["Tana River", "Garissa", "Kilifi", "Mandera", "Turkana", "Kwale", "Nairobi", "Mombasa", "Kisumu", "Busia", "Siaya"];
  
  outbreakCounties.forEach(c => affectedCounties.set(c, "outbreak"));
  floodCounties.forEach(c => {
    if (affectedCounties.has(c)) affectedCounties.set(c, "both");
    else affectedCounties.set(c, "flood");
  });

  return (
    <div className="bg-card border border-border rounded-lg p-5 shadow-card">
      <h3 className="text-sm font-semibold text-card-foreground mb-3">Geographic Overview</h3>
      <div className="relative">
        <svg viewBox="40 30 300 340" className="w-full h-auto max-h-[400px]">
          {/* Simplified Kenya outline */}
          <path
            d="M100,50 L160,40 L200,45 L250,55 L310,80 L330,120 L320,170 L300,220 L280,260 L260,290 L240,320 L230,350 L210,360 L190,340 L170,320 L150,310 L130,300 L110,280 L100,260 L90,240 L85,220 L90,200 L95,180 L100,160 L95,140 L90,120 L85,100 L90,70 Z"
            fill="hsl(var(--muted))"
            stroke="hsl(var(--border))"
            strokeWidth="1.5"
          />
          
          {/* County markers */}
          {Object.entries(countyPositions).map(([county, pos]) => {
            const type = affectedCounties.get(county);
            if (!type) return null;
            const color = type === "outbreak" ? "hsl(var(--destructive))" : type === "flood" ? "hsl(var(--info))" : "hsl(var(--accent))";
            return (
              <g key={county}>
                <circle cx={pos.x} cy={pos.y} r={type === "both" ? 7 : 5} fill={color} opacity={0.7} />
                <circle cx={pos.x} cy={pos.y} r={type === "both" ? 7 : 5} fill="none" stroke={color} strokeWidth="1" opacity={0.3} className="animate-pulse-dot" />
              </g>
            );
          })}
        </svg>
        
        {/* Legend */}
        <div className="flex items-center gap-4 mt-3 justify-center">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-destructive opacity-70" />
            <span className="text-[10px] text-muted-foreground">Disease Outbreak</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-info opacity-70" />
            <span className="text-[10px] text-muted-foreground">Flood Impact</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-accent opacity-70" />
            <span className="text-[10px] text-muted-foreground">Both</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KenyaMapOverview;
