import { useState, useEffect } from "react";

const WORKOUTS = [
  { id:"11.1", year:2011, tipo:"AMRAP", tiempo:"10 min", movs:["Double-Unders","Power Snatch"], reps:"30 DU / 15 PS (75/55 lb)", nota:"" },
  { id:"11.2", year:2011, tipo:"AMRAP", tiempo:"15 min", movs:["Deadlift","Push-Up","Box Jump"], reps:"9/12/15", nota:"" },
  { id:"11.3", year:2011, tipo:"AMRAP", tiempo:"5 min", movs:["Squat Clean & Jerk"], reps:"165/110 lb", nota:"" },
  { id:"11.4", year:2011, tipo:"AMRAP", tiempo:"10 min", movs:["Bar-Facing Burpee","Overhead Squat","Muscle-Up"], reps:"60/30/10", nota:"" },
  { id:"11.5", year:2011, tipo:"AMRAP", tiempo:"20 min", movs:["Power Clean","Toes-to-Bar","Wall Ball"], reps:"5/10/15", nota:"" },
  { id:"11.6", year:2011, tipo:"AMRAP", tiempo:"7 min", movs:["Thruster","Chest-to-Bar Pull-Up"], reps:"3-6-9-12... (100/65 lb)", nota:"" },
  { id:"12.1", year:2012, tipo:"AMRAP", tiempo:"7 min", movs:["Burpee"], reps:"MAX", nota:"" },
  { id:"12.2", year:2012, tipo:"AMRAP", tiempo:"10 min", movs:["Snatch"], reps:"Peso creciente (75→135→165→210 lb)", nota:"" },
  { id:"12.3", year:2012, tipo:"AMRAP", tiempo:"18 min", movs:["Box Jump","Push Press","Toes-to-Bar"], reps:"15/12/9", nota:"" },
  { id:"12.4", year:2012, tipo:"AMRAP", tiempo:"12 min", movs:["Wall Ball","Double-Unders","Muscle-Up"], reps:"150/90/30", nota:"" },
  { id:"12.5", year:2012, tipo:"AMRAP", tiempo:"7 min", movs:["Thruster","Chest-to-Bar Pull-Up"], reps:"3-6-9-12... (100/65 lb)", nota:"↩ 11.6" },
  { id:"13.1", year:2013, tipo:"AMRAP", tiempo:"17 min", movs:["Burpee","Snatch"], reps:"40+30 reps peso creciente", nota:"" },
  { id:"13.2", year:2013, tipo:"AMRAP", tiempo:"10 min", movs:["Shoulder-to-Overhead","Deadlift","Box Jump"], reps:"5/10/15 (115/75 lb)", nota:"" },
  { id:"13.3", year:2013, tipo:"AMRAP", tiempo:"12 min", movs:["Wall Ball","Double-Unders","Muscle-Up"], reps:"150/90/30", nota:"↩ 12.4" },
  { id:"13.4", year:2013, tipo:"AMRAP", tiempo:"7 min", movs:["Clean & Jerk","Toes-to-Bar"], reps:"3-6-9... (135/95 lb)", nota:"" },
  { id:"13.5", year:2013, tipo:"AMRAP", tiempo:"4 min (+)", movs:["Thruster","Chest-to-Bar Pull-Up"], reps:"15/15 (+4 min c/90 reps)", nota:"" },
  { id:"14.1", year:2014, tipo:"AMRAP", tiempo:"10 min", movs:["Double-Unders","Power Snatch"], reps:"30/15 (75/55 lb)", nota:"↩ 11.1" },
  { id:"14.2", year:2014, tipo:"Por tiempo", tiempo:"ventanas 3 min", movs:["Overhead Squat","Chest-to-Bar Pull-Up"], reps:"10+10 reps → +2 cada ronda", nota:"" },
  { id:"14.3", year:2014, tipo:"AMRAP", tiempo:"8 min", movs:["Deadlift","Box Jump"], reps:"Peso creciente / 15 BJ (24/20 in)", nota:"" },
  { id:"14.4", year:2014, tipo:"AMRAP", tiempo:"14 min", movs:["Calorie Row","Toes-to-Bar","Wall Ball","Clean","Muscle-Up"], reps:"60/50/40/30/20", nota:"" },
  { id:"14.5", year:2014, tipo:"Por tiempo", tiempo:"—", movs:["Thruster","Burpee"], reps:"21-18-15-12-9-6-3 (95/65 lb)", nota:"" },
  { id:"15.1", year:2015, tipo:"AMRAP", tiempo:"9 min", movs:["Toes-to-Bar","Deadlift","Snatch"], reps:"15/10/5 (115/75 lb)", nota:"" },
  { id:"15.1a", year:2015, tipo:"1-RM", tiempo:"6 min", movs:["Clean & Jerk"], reps:"1-RM tras 15.1", nota:"" },
  { id:"15.2", year:2015, tipo:"Por tiempo", tiempo:"ventanas 3 min", movs:["Overhead Squat","Chest-to-Bar Pull-Up"], reps:"10+10 → +2 reps/ronda", nota:"↩ 14.2" },
  { id:"15.3", year:2015, tipo:"AMRAP", tiempo:"14 min", movs:["Muscle-Up","Wall Ball","Double-Unders"], reps:"7/50/100", nota:"" },
  { id:"15.4", year:2015, tipo:"AMRAP", tiempo:"8 min", movs:["Handstand Push-Up","Clean"], reps:"3-6-9... (185/125 lb)", nota:"" },
  { id:"15.5", year:2015, tipo:"Por tiempo", tiempo:"—", movs:["Calorie Row","Thruster"], reps:"27-21-15-9 (95/65 lb)", nota:"" },
  { id:"16.1", year:2016, tipo:"AMRAP", tiempo:"20 min", movs:["Overhead Lunge","Bar-Facing Burpee","Chest-to-Bar Pull-Up"], reps:"25ft / 8 / 25ft / 8 (95/65 lb)", nota:"" },
  { id:"16.2", year:2016, tipo:"Por tiempo", tiempo:"ventanas 4 min", movs:["Toes-to-Bar","Double-Unders","Squat Clean"], reps:"25/50/15 peso creciente", nota:"" },
  { id:"16.3", year:2016, tipo:"AMRAP", tiempo:"7 min", movs:["Power Snatch","Bar Muscle-Up"], reps:"10/3 (75/55 lb)", nota:"" },
  { id:"16.4", year:2016, tipo:"AMRAP", tiempo:"13 min", movs:["Deadlift","Wall Ball","Calorie Row","Handstand Push-Up"], reps:"55/55/55/55", nota:"" },
  { id:"16.5", year:2016, tipo:"Por tiempo", tiempo:"—", movs:["Thruster","Burpee"], reps:"21-18-15-12-9-6-3 (95/65 lb)", nota:"↩ 14.5" },
  { id:"17.1", year:2017, tipo:"Por tiempo", tiempo:"—", movs:["DB Snatch","Burpee Box Jump-Over"], reps:"10-20-30-40-50 / 15 c/set (50/35 lb)", nota:"" },
  { id:"17.2", year:2017, tipo:"AMRAP", tiempo:"12 min", movs:["DB Walking Lunge","Toes-to-Bar","DB Power Clean"], reps:"50ft+16+8 (50/35 lb)", nota:"" },
  { id:"17.3", year:2017, tipo:"Por tiempo", tiempo:"ventanas", movs:["Chest-to-Bar Pull-Up","Squat Snatch"], reps:"Peso creciente (95→225/65→155 lb)", nota:"" },
  { id:"17.4", year:2017, tipo:"AMRAP", tiempo:"13 min", movs:["Deadlift","Wall Ball","Calorie Row","Handstand Push-Up"], reps:"55/55/55/55", nota:"↩ 16.4" },
  { id:"17.5", year:2017, tipo:"Por tiempo", tiempo:"—", movs:["Thruster","Double-Unders"], reps:"10 rds: 9 Thrusters + 35 DU (95/65 lb)", nota:"" },
  { id:"18.1", year:2018, tipo:"AMRAP", tiempo:"20 min", movs:["Toes-to-Bar","DB Hang Clean & Jerk","Calorie Row"], reps:"8/10/14 (50/35 lb)", nota:"" },
  { id:"18.2", year:2018, tipo:"Por tiempo + 1-RM", tiempo:"—", movs:["DB Squat","Bar-Facing Burpee","Clean"], reps:"1-2-3-...-10 + 18.2a Clean 1-RM", nota:"" },
  { id:"18.3", year:2018, tipo:"AMRAP", tiempo:"14 min", movs:["Double-Unders","Overhead Squat","Ring Muscle-Up","DB Snatch","Bar Muscle-Up"], reps:"100/20/12/20/12 (115/80 lb)", nota:"" },
  { id:"18.4", year:2018, tipo:"Por tiempo", tiempo:"cap 9 min", movs:["Deadlift","Handstand Push-Up","Handstand Walk"], reps:"21-15-9 / peso pesado + 50ft HS Walk", nota:"" },
  { id:"18.5", year:2018, tipo:"AMRAP", tiempo:"7 min", movs:["Thruster","Chest-to-Bar Pull-Up"], reps:"3-6-9... (100/65 lb)", nota:"↩ 11.6/12.5" },
  { id:"19.1", year:2019, tipo:"AMRAP", tiempo:"15 min", movs:["Wall Ball","Calorie Row"], reps:"19/19 (20/14 lb)", nota:"" },
  { id:"19.2", year:2019, tipo:"Por tiempo", tiempo:"ventanas", movs:["Toes-to-Bar","Double-Unders","Squat Clean"], reps:"25/50/15 peso creciente", nota:"" },
  { id:"19.3", year:2019, tipo:"Por tiempo", tiempo:"cap 10 min", movs:["DB Overhead Lunge","DB Box Step-Up","Strict HSPU","Handstand Walk"], reps:"200ft/50/50/200ft", nota:"" },
  { id:"19.4", year:2019, tipo:"Por tiempo", tiempo:"cap 12 min", movs:["Snatch","Bar-Facing Burpee","Bar Muscle-Up"], reps:"3×10 snatches + 3×10 BMU con burpees", nota:"" },
  { id:"19.5", year:2019, tipo:"Por tiempo", tiempo:"—", movs:["Thruster","Chest-to-Bar Pull-Up"], reps:"33-27-21-15-9 (95/65 lb)", nota:"" },
  { id:"20.1", year:2020, tipo:"Por tiempo", tiempo:"cap 15 min", movs:["Ground-to-Overhead","Bar-Facing Burpee"], reps:"10 rds: 8 GTO + 10 BFB (95/65 lb)", nota:"" },
  { id:"20.2", year:2020, tipo:"AMRAP", tiempo:"20 min", movs:["DB Thruster","Toes-to-Bar","Double-Unders"], reps:"4/6/24 (50/35 lb)", nota:"" },
  { id:"20.3", year:2020, tipo:"Por tiempo", tiempo:"cap 9 min", movs:["Deadlift","Handstand Push-Up","Handstand Walk"], reps:"21-15-9 / 315/205 lb + HS Walk", nota:"↩ 18.4" },
  { id:"20.4", year:2020, tipo:"Por tiempo", tiempo:"cap 20 min", movs:["Box Jump","Clean & Jerk"], reps:"Box Jumps + C&J peso creciente", nota:"" },
  { id:"20.5", year:2020, tipo:"Por tiempo", tiempo:"cap 20 min", movs:["Ring Muscle-Up","Calorie Row","Wall Ball"], reps:"40/80/120 (partición libre)", nota:"" },
  { id:"21.1", year:2021, tipo:"Por tiempo", tiempo:"cap 15 min", movs:["Wall Walk","Double-Unders"], reps:"1-3-6-9-15-21 WW / 10-30-60-90-150-210 DU", nota:"" },
  { id:"21.2", year:2021, tipo:"Por tiempo", tiempo:"—", movs:["DB Snatch","Burpee Box Jump-Over"], reps:"10-20-30-40-50 / 15 c/set", nota:"↩ 17.1" },
  { id:"21.3", year:2021, tipo:"Por tiempo", tiempo:"cap 15 min", movs:["Front Squat","Toes-to-Bar","Thruster","Chest-to-Bar Pull-Up","Bar Muscle-Up"], reps:"15/30/15 × 3 bloques (pull ascendente)", nota:"" },
  { id:"21.4", year:2021, tipo:"1-RM complejo", tiempo:"7 min", movs:["Deadlift","Clean","Hang Clean","Jerk"], reps:"1-RM complejo (tras 21.3)", nota:"" },
  { id:"22.1", year:2022, tipo:"AMRAP", tiempo:"15 min", movs:["Wall Walk","DB Snatch","Box Jump"], reps:"3/12/15 (50/35 lb)", nota:"" },
  { id:"22.2", year:2022, tipo:"Por tiempo", tiempo:"cap 10 min", movs:["Deadlift","Bar-Facing Burpee"], reps:"1-2-3-...-10-...-3-2-1 escalera (225/155 lb)", nota:"" },
  { id:"22.3", year:2022, tipo:"Por tiempo", tiempo:"cap 12 min", movs:["Pull-Up","Double-Unders","Thruster","Chest-to-Bar Pull-Up","Bar Muscle-Up"], reps:"21/42/21 → 18/36/18 → 15/30/15 peso creciente", nota:"" },
  { id:"23.1", year:2023, tipo:"AMRAP", tiempo:"14 min", movs:["Calorie Row","Toes-to-Bar","Wall Ball","Clean","Muscle-Up"], reps:"60/50/40/30/20", nota:"" },
  { id:"23.2A", year:2023, tipo:"AMRAP", tiempo:"15 min", movs:["Burpee Pull-Up","Shuttle Run"], reps:"5 BPU + 10 SR (50ft) + +5 BPU/ronda", nota:"" },
  { id:"23.2B", year:2023, tipo:"1-RM", tiempo:"5 min", movs:["Thruster"], reps:"1-RM desde el suelo", nota:"" },
  { id:"23.3", year:2023, tipo:"Por tiempo", tiempo:"cap 6→9→12 min", movs:["Wall Walk","Double-Unders","Snatch","Strict HSPU"], reps:"5 WW / 50 DU / Snatches peso creciente + HSPU", nota:"" },
  { id:"24.1", year:2024, tipo:"Por tiempo", tiempo:"cap 15 min", movs:["DB Snatch","Lateral Burpee Over DB"], reps:"21-15-9 (50/35 lb)", nota:"" },
  { id:"24.2", year:2024, tipo:"AMRAP", tiempo:"20 min", movs:["Calorie Row","Deadlift","Double-Unders"], reps:"300m Row / 10 DL (135/95 lb) / 50 DU", nota:"" },
  { id:"24.3", year:2024, tipo:"Por tiempo", tiempo:"cap 15 min", movs:["Thruster","Chest-to-Bar Pull-Up","Bar Muscle-Up"], reps:"5×7 Thrusters+C2B → 5×7 Thrusters (↑peso)+BMU", nota:"" },
  { id:"25.1", year:2025, tipo:"AMRAP", tiempo:"15 min", movs:["Lateral Burpee Over DB","DB Hang Clean-to-Overhead","Walking Lunge"], reps:"+3 reps/ronda (50/35 lb)", nota:"" },
  { id:"25.2", year:2025, tipo:"Por tiempo", tiempo:"cap 12 min", movs:["Pull-Up","Double-Unders","Thruster","Chest-to-Bar Pull-Up","Bar Muscle-Up"], reps:"21/42/21 → 18/36/18 → 15/30/15 peso creciente", nota:"↩ 22.3" },
  { id:"25.3", year:2025, tipo:"Por tiempo", tiempo:"cap 20 min", movs:["Wall Walk","Calorie Row","Deadlift","Clean","Snatch"], reps:"5 WW + 50 Cal Row + 25 reps peso creciente × 3 bloques", nota:"" },
  { id:"26.1", year:2026, tipo:"Por tiempo", tiempo:"cap 12 min", movs:["Wall Ball","Box Jump-Over"], reps:"Pirámide 20-30-40-66-40-30-20 WB / BJ-Overs intercalados (20/14 lb)", nota:"" },
  { id:"26.2", year:2026, tipo:"Por tiempo", tiempo:"cap 15 min", movs:["DB Overhead Lunge","DB Snatch","Pull-Up","Chest-to-Bar Pull-Up","Ring Muscle-Up"], reps:"3 rds: 80ft OH Lunge + 20 DB Snatches + Pull-Ups progresivos (50/35 lb)", nota:"" },
];

const EXERCISE_FREQ = (() => {
  const count = {};
  WORKOUTS.forEach(w => w.movs.forEach(m => { count[m] = (count[m] || 0) + 1; }));
  return Object.entries(count).sort((a,b) => b[1]-a[1]).slice(0,20);
})();
const MAX_FREQ = EXERCISE_FREQ[0][1];

const YEAR_COLORS = {
  2011:"#e74c3c",2012:"#e67e22",2013:"#f39c12",2014:"#27ae60",
  2015:"#16a085",2016:"#2980b9",2017:"#8e44ad",2018:"#c0392b",
  2019:"#d35400",2020:"#1abc9c",2021:"#6c3483",2022:"#b7950b",
  2023:"#cb4335",2024:"#148f77",2025:"#117a65",2026:"#1a252f",
};

const TIPO_COLORS = {
  "AMRAP": { bg:"#e8f8f0", text:"#1a7a45", border:"#a9dfbf" },
  "Por tiempo": { bg:"#eaf4fb", text:"#1a5276", border:"#a9cce3" },
  "1-RM": { bg:"#fdf2f8", text:"#76448a", border:"#d7bde2" },
  "1-RM complejo": { bg:"#fdf2f8", text:"#76448a", border:"#d7bde2" },
  "Por tiempo + 1-RM": { bg:"#eaf4fb", text:"#1a5276", border:"#a9cce3" },
};

// ─── CANDIDATOS 26.3 ─────────────────────────────────────────────────────────

const CANDIDATES = [
  { mov:"Calorie Row", prob:92, cat:"Cardio / Remo", color:"#1a7a45", bg:"#e8f8f0", border:"#a9dfbf",
    razones:["Ausente en 26.1 y 26.2","Aparece en 14 de 16 años del Open","Movimiento de cierre clásico — siempre en el WOD final"] },
  { mov:"Toes-to-Bar", prob:85, cat:"Gimnasia core", color:"#1a5276", bg:"#eaf4fb", border:"#a9cce3",
    razones:["Ausente en 26.1 y 26.2","10 apariciones históricas","Complemento natural de cualquier formato largo"] },
  { mov:"Deadlift", prob:82, cat:"Halterofilia", color:"#7b241c", bg:"#fdf0eb", border:"#f0b9a0",
    razones:["Ausente en toda la edición 2026","Presente en 11 de 16 años","Imprescindible en el WOD final de fuerza"] },
  { mov:"Handstand Push-Up", prob:78, cat:"Gimnasia inversión", color:"#76448a", bg:"#f5eef8", border:"#d2b4de",
    razones:["Ausente en 26.1 y 26.2","9 ediciones con HSPU","Siempre aparece al menos una vez por año"] },
  { mov:"Double-Unders", prob:72, cat:"Cardio salto", color:"#b7950b", bg:"#fef9e7", border:"#f9e4a0",
    razones:["Ausente en toda la edición 2026","12 apariciones — el cardio más frecuente","Relleno natural entre movimientos pesados"] },
  { mov:"Snatch (barra)", prob:65, cat:"Olímpico", color:"#1a5276", bg:"#eaf4fb", border:"#a9cce3",
    razones:["El Snatch de barra ≠ DB Snatch (26.2)","10 apariciones históricas","Peso creciente es el formato favorito del WOD 3"] },
  { mov:"Clean & Jerk", prob:58, cat:"Olímpico", color:"#1a5276", bg:"#eaf4fb", border:"#a9cce3",
    razones:["Ausente en 26.1 y 26.2","WOD final con barra olímpica es tradición","Puede combinarse con chipper o complejo"] },
  { mov:"Calorie Ski / Bike Erg", prob:52, cat:"Cardio máquina", color:"#117a65", bg:"#e8f8f5", border:"#a2d9ce",
    razones:["3 años intentando entrar en el Open","Patrón diferente al remo — no es repetición","CrossFit Games ya lo usa regularmente"] },
  { mov:"Handstand Walk", prob:48, cat:"Gimnasia inversión", color:"#76448a", bg:"#f5eef8", border:"#d2b4de",
    razones:["Ausente en toda la edición 2026","Movimiento élite diferenciador del WOD final","Ciclo de ~6 años desde 19.3/20.3"] },
  { mov:"Wall Walk", prob:42, cat:"Gimnasia inversión", color:"#117a65", bg:"#e8f8f5", border:"#a2d9ce",
    razones:["Usado en 23.3, 24.1, 25.3 — posible descanso","Patrón diferente al HSPU pese a ser inversión","Probabilidad media-baja por saturación reciente"] },
  { mov:"Single-Leg Squat / Pistol", prob:35, cat:"Gimnasia pierna", color:"#1a7a45", bg:"#e8f8f0", border:"#a9dfbf",
    razones:["Ciclo ~6 años desde 20.4 lo acerca a 2026","Diferencia clara con Box Jump-Over (26.1)","Baja frecuencia pero patrón de reintroducción"] },
  { mov:"Burpee (plano / bar-facing)", prob:32, cat:"Cardio cuerpo", color:"#b7950b", bg:"#fef9e7", border:"#f9e4a0",
    razones:["Burpee Box Jump-Over descartado (≈ BJ-Over de 26.1)","Burpee plano o Bar-Facing siguen válidos","26.1 saturó el patrón de salto — baja prioridad"] },
  { mov:"Rope Climb", prob:18, cat:"Gimnasia tracción", color:"#7f8c8d", bg:"#f0f3f7", border:"#d5d8dc",
    razones:["Muy baja frecuencia histórica en el Open","Requiere equipo específico — no universal","Más probable en Quarterfinals que en Open"] },
  { mov:"Overhead Squat (barra)", prob:14, cat:"Halterofilia", color:"#7f8c8d", bg:"#f0f3f7", border:"#d5d8dc",
    razones:["Última aparición: 18.3 — 8 años sin aparecer","Alta tasa de no-score en el Open general","Más probable en Quarterfinals"] },
];

const PROB_TIERS = [
  { label:"🟢 Alta probabilidad", min:70, color:"#1a7a45" },
  { label:"🟡 Media probabilidad", min:38, color:"#b7950b" },
  { label:"⚪ Baja probabilidad",  min:0,  color:"#7f8c8d" },
];

const TIPO_ICON = { "AMRAP":"🔄","Por tiempo":"⏱️","1-RM":"🏋️","1-RM complejo":"🏋️","Por tiempo + 1-RM":"⏱️" };

function CandidateRow({ c, isMobile }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        background:"#ffffff", border:`1px solid ${open ? c.border : "#e8ecf0"}`,
        borderLeft:`4px solid ${c.color}`,
        borderRadius:"8px", padding:"12px 16px",
        cursor:"pointer", transition:"all 0.15s",
        boxShadow: open ? `0 2px 10px ${c.color}18` : "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      {/* Main row */}
      <div style={{display:"flex", alignItems:"center", gap:"12px"}}>
        {/* Probability number */}
        <div style={{
          minWidth:"48px", textAlign:"center",
          fontWeight:"900", fontSize:"1.15rem", color:c.color,
          letterSpacing:"-0.03em", fontFamily:"'Arial Black',sans-serif", lineHeight:1,
        }}>{c.prob}%</div>

        {/* Bar */}
        <div style={{width:"90px", flexShrink:0}}>
          <div style={{height:"6px", background:"#f0f3f7", borderRadius:"3px", overflow:"hidden"}}>
            <div style={{
              height:"100%", width:`${c.prob}%`,
              background:`linear-gradient(90deg,${c.color},${c.color}88)`,
              borderRadius:"3px",
            }}/>
          </div>
        </div>

        {/* Name */}
        <div style={{flex:1, fontWeight:"700", fontSize: isMobile ? "0.8rem" : "0.9rem", color:"#1a252f", fontFamily:"'Arial',sans-serif", lineHeight: "1.2"}}>
          {c.mov}
        </div>

        {/* Category pill */}
        {!isMobile && (
          <span style={{
            background:c.bg, color:c.color, border:`1px solid ${c.border}`,
            fontSize:"0.62rem", padding:"3px 8px", borderRadius:"4px",
            fontWeight:"600", fontFamily:"'Arial',sans-serif", whiteSpace:"nowrap",
            flexShrink:0,
          }}>{c.cat}</span>
        )}

        {/* Toggle */}
        <span style={{color:"#bdc3c7", fontSize:"0.75rem", flexShrink:0}}>{open ? "▲" : "▼"}</span>
      </div>

      {/* Expanded reasons */}
      {open && (
        <div style={{marginTop:"10px", paddingTop:"10px", borderTop:`1px solid ${c.border}`}}>
          <ul style={{margin:0, padding:0, listStyle:"none", display:"flex", flexDirection:"column", gap:"5px"}}>
            {c.razones.map((r,i) => (
              <li key={i} style={{display:"flex", gap:"8px", color:"#5d6d7e", fontSize:"0.75rem", lineHeight:"1.5", fontFamily:"'Arial',sans-serif"}}>
                <span style={{color:c.color, flexShrink:0, fontSize:"0.6rem", marginTop:"4px"}}>◆</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("wods");
  const [yearFilter, setYearFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [expandedWod, setExpandedWod] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const years = [...new Set(WORKOUTS.map(w => w.year))];

  const filteredWods = WORKOUTS.filter(w => {
    const matchY = yearFilter === "all" || w.year === Number(yearFilter);
    const q = search.toLowerCase();
    const matchS = !q || w.id.toLowerCase().includes(q) || w.movs.some(m => m.toLowerCase().includes(q)) || w.tipo.toLowerCase().includes(q);
    return matchY && matchS;
  });

  const S = {
    page: { minHeight:"100vh", background:"#f4f6f9", fontFamily:"'Georgia', 'Times New Roman', serif", color:"#1a252f" },
    header: {
      background:"#ffffff",
      borderBottom:"2px solid #e8ecf0",
      padding: isMobile ? "20px 16px 0" : "28px 28px 0",
      position:"sticky", top:0, zIndex:100,
      boxShadow:"0 2px 12px rgba(0,0,0,0.06)",
    },
    headerInner: { maxWidth:"1100px", margin:"0 auto" },
    logo: {
      display:"inline-block",
      background:"#1a252f", color:"#f4f6f9",
      fontWeight:"900", fontSize: isMobile ? "1.1rem" : "1.3rem",
      padding:"7px 14px", borderRadius:"6px",
      letterSpacing:"-0.03em", fontFamily:"'Arial Black', sans-serif",
    },
    title: { margin:"0 0 2px", fontSize: isMobile ? "1.3rem" : "1.6rem", fontWeight:"900", letterSpacing:"-0.04em", color:"#1a252f", fontFamily:"'Arial Black', sans-serif" },
    subtitle: { margin:0, color:"#7f8c8d", fontSize: isMobile ? "0.65rem" : "0.75rem", letterSpacing:"0.1em", textTransform:"uppercase" },
    tabs: { display:"flex", gap:"4px", marginTop:"20px", overflowX: "auto", whiteSpace: "nowrap" },
    tabBtn: (active) => ({
      background: active ? "#1a252f" : "transparent",
      color: active ? "#ffffff" : "#7f8c8d",
      border:"none", padding: isMobile ? "10px 14px" : "10px 20px",
      fontFamily:"'Arial Black', sans-serif",
      fontWeight:"700", fontSize: isMobile ? "0.65rem" : "0.7rem",
      letterSpacing:"0.06em", cursor:"pointer",
      borderRadius:"6px 6px 0 0", transition:"all 0.15s",
      textTransform:"uppercase",
    }),
    main: { maxWidth:"1100px", margin:"0 auto", padding: isMobile ? "16px" : "28px" },
    card: (expanded, yc) => ({
      background:"#ffffff",
      border:`1px solid ${expanded ? yc+"88" : "#e8ecf0"}`,
      borderTop:`3px solid ${yc}`,
      borderRadius:"8px",
      padding:"16px",
      cursor:"pointer",
      transition:"all 0.18s",
      boxShadow: expanded ? `0 4px 16px ${yc}22` : "0 1px 4px rgba(0,0,0,0.05)",
    }),
    pill: (tipo) => ({
      background: TIPO_COLORS[tipo]?.bg || "#f0f0f0",
      color: TIPO_COLORS[tipo]?.text || "#333",
      border:`1px solid ${TIPO_COLORS[tipo]?.border || "#ddd"}`,
      fontSize:"0.63rem", padding:"3px 8px",
      borderRadius:"4px", fontWeight:"700",
      letterSpacing:"0.05em", fontFamily:"'Arial', sans-serif",
    }),
    movPill: { background:"#f0f3f7", border:"1px solid #dde3ea", color:"#4a5568", fontSize:"0.67rem", padding:"3px 9px", borderRadius:"4px", fontFamily:"'Arial', sans-serif" },
    repBox: (yc) => ({
      marginTop:"10px", padding:"10px 12px",
      background:"#f8f9fb", borderRadius:"6px",
      color:"#2c3e50", fontSize:"0.78rem", lineHeight:"1.6",
      borderLeft:`3px solid ${yc}`,
    }),
  };

  return (
    <div style={S.page}>
      {/* HEADER */}
      <div style={S.header}>
        <div style={S.headerInner}>
          <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"10px"}}>
            <span style={S.logo}>CF</span>
            <div>
              <h1 style={S.title}>CrossFit Open</h1>
              <p style={S.subtitle}>2011 → 2026 · {WORKOUTS.length} workouts · análisis completo</p>
            </div>
          </div>
          <div style={S.tabs}>
            {[
              {k:"wods", label:"📋 Todos los WODs"},
              {k:"freq", label:"📊 Frecuencia"},
              {k:"pred", label:"🔮 Predicción 26.3"},
            ].map(t => (
              <button key={t.k} onClick={() => setTab(t.k)} style={S.tabBtn(tab===t.k)}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={S.main}>

        {/* ══ TAB: WODS ══ */}
        {tab === "wods" && (
          <div>
            {/* Filters */}
            <div style={{display:"flex",gap:"10px",marginBottom:"22px",flexWrap:"wrap"}}>
              <input value={search} onChange={e=>setSearch(e.target.value)}
                placeholder="🔍 Buscar ejercicio, WOD o formato..."
                style={{
                  flex:1, minWidth:"200px",
                  background:"#ffffff", border:"1px solid #dde3ea",
                  color:"#1a252f", borderRadius:"8px",
                  padding:"10px 14px", fontFamily:"inherit", fontSize:"0.85rem",
                  outline:"none", boxShadow:"0 1px 3px rgba(0,0,0,0.05)",
                }}
              />
              <select value={yearFilter} onChange={e=>setYearFilter(e.target.value)} style={{
                background:"#ffffff", border:"1px solid #dde3ea",
                color:"#1a252f", borderRadius:"8px",
                padding:"10px 14px", fontFamily:"inherit", fontSize:"0.85rem",
                outline:"none", cursor:"pointer", boxShadow:"0 1px 3px rgba(0,0,0,0.05)",
              }}>
                <option value="all">Todos los años</option>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div style={{color:"#aab2bd",fontSize:"0.75rem",marginBottom:"16px",fontFamily:"'Arial',sans-serif"}}>
              Mostrando {filteredWods.length} de {WORKOUTS.length} workouts · toca una card para ver detalle
            </div>

            {(yearFilter === "all" ? years : [Number(yearFilter)]).map(year => {
              const wods = filteredWods.filter(w => w.year === year);
              if (!wods.length) return null;
              const yc = YEAR_COLORS[year];
              return (
                <div key={year} style={{marginBottom:"32px"}}>
                  {/* Year header */}
                  <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"14px"}}>
                    <div style={{
                      background:yc, color:"#fff",
                      fontWeight:"900", fontSize:"0.95rem",
                      padding:"4px 16px", borderRadius:"4px",
                      letterSpacing:"0.06em", fontFamily:"'Arial Black',sans-serif",
                    }}>{year}</div>
                    <div style={{flex:1,height:"1px",background:"#e8ecf0"}}/>
                    <span style={{color:"#bdc3c7",fontSize:"0.72rem",fontFamily:"'Arial',sans-serif"}}>{wods.length} workouts</span>
                  </div>

                  {/* Cards grid */}
                  <div style={{display:"grid",gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(300px,1fr))",gap:"10px"}}>
                    {wods.map(w => {
                      const isExp = expandedWod === w.id;
                      return (
                        <div key={w.id}
                          onClick={() => setExpandedWod(isExp ? null : w.id)}
                          style={S.card(isExp, yc)}
                          onMouseEnter={e => { if(!isExp) e.currentTarget.style.boxShadow=`0 4px 14px ${yc}22`; }}
                          onMouseLeave={e => { if(!isExp) e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.05)"; }}
                        >
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"8px"}}>
                            <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                              <span style={{
                                fontWeight:"900", fontSize:"1.1rem", color:yc,
                                letterSpacing:"-0.02em", fontFamily:"'Arial Black',sans-serif",
                              }}>{w.id}</span>
                              {w.nota && (
                                <span style={{
                                  background:"#fff8e7", color:"#d68910",
                                  fontSize:"0.62rem", padding:"2px 6px",
                                  borderRadius:"4px", fontWeight:"700",
                                  border:"1px solid #f9e4a0", fontFamily:"'Arial',sans-serif",
                                }}>{w.nota}</span>
                              )}
                            </div>
                            <span style={S.pill(w.tipo)}>{TIPO_ICON[w.tipo]} {w.tipo}</span>
                          </div>

                          <div style={{color:"#aab2bd",fontSize:"0.68rem",marginBottom:"9px",fontFamily:"'Arial',sans-serif",letterSpacing:"0.04em"}}>
                            ⏰ {w.tiempo}
                          </div>

                          <div style={{display:"flex",flexWrap:"wrap",gap:"5px"}}>
                            {w.movs.map(m => (
                              <span key={m} style={S.movPill}>{m}</span>
                            ))}
                          </div>

                          {isExp && <div style={S.repBox(yc)}>{w.reps}</div>}
                          {!isExp && <div style={{color:"#d5d8dc",fontSize:"0.62rem",marginTop:"8px",fontFamily:"'Arial',sans-serif"}}>↗ toca para ver reps y pesos</div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ══ TAB: FREQ ══ */}
        {tab === "freq" && (
          <div>
            <div style={{marginBottom:"24px"}}>
              <h2 style={{margin:"0 0 4px",fontSize:"1.2rem",fontWeight:"900",letterSpacing:"-0.03em",fontFamily:"'Arial Black',sans-serif"}}>
                Ejercicios más frecuentes
              </h2>
              <p style={{margin:0,color:"#7f8c8d",fontSize:"0.8rem",fontFamily:"'Arial',sans-serif"}}>
                Apariciones en los {WORKOUTS.length} workouts del Open (2011–2026)
              </p>
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
              {EXERCISE_FREQ.map(([ex, cnt], i) => {
                const pct = (cnt / MAX_FREQ) * 100;
                const medal = i===0?"🥇":i===1?"🥈":i===2?"🥉":"";
                const barColors = ["#f39c12","#95a5a6","#cd7f32"];
                const barColor = i < 3 ? barColors[i] : i < 8 ? "#2980b9" : "#bdc3c7";
                const textColor = i < 3 ? barColors[i] : i < 8 ? "#2980b9" : "#aab2bd";
                return (
                  <div key={ex} style={{
                    background:"#ffffff",
                    border:"1px solid #e8ecf0",
                    borderRadius:"8px",
                    padding:"12px 18px",
                    display:"flex",
                    alignItems:"center",
                    gap:"14px",
                    boxShadow:"0 1px 4px rgba(0,0,0,0.04)",
                  }}>
                    <div style={{width:"32px",fontWeight:"900",fontSize:i<3?"1.1rem":"0.8rem",color:textColor,textAlign:"center",flexShrink:0,fontFamily:"'Arial Black',sans-serif"}}>
                      {medal||`#${i+1}`}
                    </div>
                    <div style={{width: isMobile ? "120px" : "190px",flexShrink:0,fontWeight:i<3?"700":"400",fontSize: isMobile ? "0.75rem" : "0.84rem",color:i<3?"#1a252f":"#5d6d7e",fontFamily:"'Arial',sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                      {ex}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{height:"7px",background:"#f0f3f7",borderRadius:"4px",overflow:"hidden"}}>
                        <div style={{
                          height:"100%", width:`${pct}%`,
                          background: i < 3 ? `linear-gradient(90deg,${barColor},${barColor}bb)` : barColor,
                          borderRadius:"4px",
                          boxShadow: i < 3 ? `0 0 6px ${barColor}66` : "none",
                        }}/>
                      </div>
                    </div>
                    <div style={{width: isMobile ? "24px" : "36px",textAlign:"right",fontWeight:"900",fontSize: isMobile ? "0.9rem" : "1rem",color:textColor,fontFamily:"'Arial Black',sans-serif",flexShrink:0}}>
                      {cnt}
                    </div>
                    <div style={{width: isMobile ? "auto" : "100px", display: isMobile ? "none" : "block",textAlign:"right",color:"#bdc3c7",fontSize:"0.65rem",flexShrink:0,fontFamily:"'Arial',sans-serif"}}>
                      aparicion{cnt!==1?"es":""}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Insights */}
            <div style={{marginTop:"28px",background:"#ffffff",border:"1px solid #e8ecf0",borderRadius:"12px",padding:"22px",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
              <h3 style={{margin:"0 0 14px",fontSize:"0.78rem",color:"#e74c3c",letterSpacing:"0.1em",textTransform:"uppercase",fontFamily:"'Arial Black',sans-serif"}}>
                💡 Insights clave
              </h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:"10px"}}>
                {[
                  {icon:"🏆",text:`Thruster es el rey: aparece ${EXERCISE_FREQ.find(e=>e[0]==="Thruster")?.[1]||"—"} veces en 16 años`},
                  {icon:"📈",text:"Toes-to-Bar y Burpees están en todos los formatos posibles"},
                  {icon:"🔁",text:"10 workouts son repeticiones directas — el 14% del total"},
                  {icon:"🏋️",text:"Los Dumbbells entraron en 2017 y son ya indispensables"},
                  {icon:"🧱",text:"Wall Walks (2021+) se han convertido en movimiento estrella"},
                  {icon:"🚣",text:"Calorie Row aparece en todos los WODs largos desde 2014"},
                ].map((ins,i) => (
                  <div key={i} style={{background:"#f8f9fb",borderRadius:"8px",padding:"12px",fontSize:"0.74rem",lineHeight:"1.5",color:"#5d6d7e",border:"1px solid #e8ecf0",fontFamily:"'Arial',sans-serif"}}>
                    <span style={{fontSize:"1rem",marginRight:"6px"}}>{ins.icon}</span>
                    {ins.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ TAB: PRED ══ */}
        {tab === "pred" && (
          <div>
            {/* Header */}
            <div style={{background:"#ffffff",border:"1px solid #e8ecf0",borderRadius:"12px",padding:"22px",marginBottom:"20px",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
              <h2 style={{margin:"0 0 8px",fontSize:"1rem",fontWeight:"900",color:"#1a252f",letterSpacing:"-0.02em",fontFamily:"'Arial Black',sans-serif"}}>
                🔮 Movimientos candidatos para el 26.3
              </h2>
              <p style={{margin:"0 0 16px",color:"#7f8c8d",fontSize:"0.8rem",lineHeight:"1.6",fontFamily:"'Arial',sans-serif"}}>
                Ranking de probabilidad basado en frecuencia histórica, ausencia en 2026 y exclusión de patrones idénticos.
                El <strong style={{color:"#1a252f"}}>26.3 se revela el 12 marzo 2026</strong>.
              </p>

              {/* Already used + excluded */}
              <div style={{display:"grid",gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",gap:"10px"}}>
                <div style={{background:"#fdf2f2",borderRadius:"8px",padding:"12px",border:"1px solid #f5c6c6"}}>
                  <div style={{fontWeight:"900",color:"#922b21",fontSize:"0.7rem",letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"6px",fontFamily:"'Arial Black',sans-serif"}}>
                    🚫 Usados este año
                  </div>
                  {[
                    {wod:"26.1", movs:"Wall Ball · Box Jump-Over"},
                    {wod:"26.2", movs:"DB OH Lunge · DB Snatch · Pull-Up · C2B · Ring MU"},
                  ].map(w => (
                    <div key={w.wod} style={{fontSize:"0.72rem",color:"#7f8c8d",marginBottom:"3px",fontFamily:"'Arial',sans-serif"}}>
                      <strong style={{color:"#922b21"}}>{w.wod}:</strong> {w.movs}
                    </div>
                  ))}
                </div>
                <div style={{background:"#fef9e7",borderRadius:"8px",padding:"12px",border:"1px solid #f9e4a0"}}>
                  <div style={{fontWeight:"900",color:"#7d6608",fontSize:"0.7rem",letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"6px",fontFamily:"'Arial Black',sans-serif"}}>
                    ⚠️ Patrón idéntico descartado
                  </div>
                  {[
                    "Thruster ≈ Wall Ball (empuje frontal + squat)",
                    "Bar/Ring Muscle-Up = mismo patrón (ya Ring MU en 26.2)",
                    "Burpee Box Jump-Over ≈ Box Jump-Over (26.1)",
                    "DB Walking Lunge ≈ DB OH Lunge (26.2)",
                  ].map((t,i) => (
                    <div key={i} style={{fontSize:"0.7rem",color:"#7f8c8d",marginBottom:"2px",fontFamily:"'Arial',sans-serif"}}>· {t}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Candidates by tier */}
            {PROB_TIERS.map(tier => {
              const items = CANDIDATES.filter(c => c.prob >= tier.min && (tier.min === 0 || c.prob < (PROB_TIERS[PROB_TIERS.indexOf(tier)-1]?.min ?? 999)));
              return (
                <div key={tier.label} style={{marginBottom:"20px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"10px"}}>
                    <span style={{fontWeight:"900",fontSize:"0.78rem",color:tier.color,fontFamily:"'Arial Black',sans-serif",letterSpacing:"0.04em"}}>{tier.label}</span>
                    <div style={{flex:1,height:"1px",background:"#e8ecf0"}}/>
                  </div>

                  <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
                    {items.map(c => (
                      <CandidateRow key={c.mov} c={c} isMobile={isMobile} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
