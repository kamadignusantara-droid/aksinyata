import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, PanelRightClose, PanelRightOpen, MapPin, TrendingUp, Sparkles, HardHat } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { absUrl } from "@/lib/api";
import { statusById, sectorById, coverOf, formatIDR, formatNum, progressLabel } from "@/lib/constants";

const Stat = ({ label, value, sub }) => (
  <div className="rounded-lg bg-slate-900/70 border border-slate-800 px-3 py-2">
    <div className="text-[9px] uppercase tracking-widest text-slate-400 mono">{label}</div>
    <div className="mono font-bold text-lg text-teal-300 leading-tight mt-0.5">{value}</div>
    {sub && <div className="text-[10px] text-slate-500">{sub}</div>}
  </div>
);

const ProjectCard = ({ p, onClick }) => {
  const s = statusById(p.status);
  const sec = sectorById(p.sector_id);
  const img = coverOf(p);
  return (
    <button onClick={() => onClick(p)} className="w-full text-left flex gap-3 p-2 rounded-lg hover:bg-slate-800/60 transition-colors border border-transparent hover:border-slate-700" data-testid={`berjalan-project-${p.id}`}>
      <div className="w-20 h-16 shrink-0 rounded-md overflow-hidden bg-slate-800 border border-slate-700">
        {img ? <img src={absUrl(img)} alt="" loading="lazy" className="w-full h-full object-cover" /> : <div className="w-full h-full grid place-items-center"><HardHat size={18} style={{ color: sec.color }} /></div>}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-semibold text-slate-100 leading-snug line-clamp-2">{p.name}</div>
        <div className="flex items-center gap-2 mt-1 text-[10px] mono text-slate-400">
          <span style={{ color: s.hex }}>● {s.label}</span>
          <span className="flex items-center gap-0.5 truncate"><MapPin size={9} />{p.kecamatan_name}</span>
          {p.budget > 0 && <span className="text-slate-300">{formatIDR(p.budget)}</span>}
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <Progress value={p.progress_pct || 0} className="h-1 bg-slate-800 flex-1" />
          <span className="text-[10px] mono text-slate-400 whitespace-nowrap">{progressLabel(p)}</span>
        </div>
      </div>
    </button>
  );
};

const ProgramCard = ({ g }) => {
  const sec = sectorById(g.sector_id);
  const img = coverOf(g);
  const m = (g.metrics || []).slice(0, 2);
  return (
    <Link to={`/program/${g.id}`} className="block rounded-lg overflow-hidden border border-slate-800 hover:border-violet-500/50 bg-slate-900/60 transition-colors" data-testid={`berjalan-program-${g.id}`}>
      {img && <img src={absUrl(img)} alt="" loading="lazy" className="w-full h-24 object-cover" />}
      <div className="p-3">
        <div className="text-[9px] uppercase tracking-widest mono" style={{ color: sec.color }}>{g.category || sec.short}</div>
        <div className="text-[13px] font-semibold text-slate-100 leading-snug mt-0.5">{g.name}</div>
        {m.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mt-2">
            {m.map((x, i) => (
              <div key={i}>
                <div className="mono font-bold text-base text-teal-300 leading-none">{formatNum(x.value)}</div>
                <div className="text-[10px] text-slate-400 leading-tight mt-0.5">{x.unit} · {x.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default function BerjalanPanel({ data, settings, onProjectClick }) {
  const [open, setOpen] = useState(() => typeof window === "undefined" || window.innerWidth >= 1024);
  const [tab, setTab] = useState("proyek");
  if (!data) return null;
  const { year, projects = [], programs = [], summary = {} } = data;
  const showPrograms = settings?.show_programs_on_home !== false;
  const list = [...projects].sort((a, b) => (b.highlight === true) - (a.highlight === true));

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="hud-strong fixed right-3 lg:right-6 bottom-20 lg:bottom-auto lg:top-[150px] z-20 rounded-xl px-3 py-2 text-xs text-teal-200 flex items-center gap-2 shadow-2xl" data-testid="berjalan-open">
        <PanelRightOpen size={14} /> Sedang berjalan {year}
      </button>
    );
  }

  return (
    <aside
      data-testid="berjalan-panel"
      className="hud-strong fixed z-20 shadow-2xl rounded-xl flex flex-col
        left-3 right-3 bottom-[68px] max-h-[52vh]
        lg:left-auto lg:right-6 lg:top-[150px] lg:bottom-6 lg:w-[400px] lg:max-h-none"
    >
      <div className="px-4 pt-3 pb-2 border-b border-slate-800/80">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-widest mono text-violet-300 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" /> Sedang berjalan · {year}</div>
          <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-100" aria-label="tutup panel" data-testid="berjalan-close"><PanelRightClose size={16} /></button>
        </div>
        <h2 className="text-lg font-extrabold text-slate-50 leading-tight mt-1">{settings?.hero_title}</h2>
        <p className="text-xs text-slate-400 mt-1 hidden sm:block">{settings?.hero_subtitle}</p>
        {settings?.leader_name && (
          <div className="flex items-center gap-2 mt-2">
            {settings.leader_photo_url && <img src={absUrl(settings.leader_photo_url)} alt="" className="w-7 h-7 rounded-full object-cover border border-violet-500/40" />}
            <div className="text-[11px] text-slate-300 leading-tight">{settings.leader_title} <b className="text-slate-100">{settings.leader_name}</b>{settings.deputy_name && <> · {settings.deputy_title} <b className="text-slate-100">{settings.deputy_name}</b></>}</div>
          </div>
        )}
        <div className="grid grid-cols-3 gap-2 mt-3">
          <Stat label="Pembangunan" value={summary.projects || 0} sub={`${summary.berjalan || 0} berjalan`} />
          <Stat label="Program" value={summary.programs || 0} sub="unggulan" />
          <Stat label="Nilai tercatat" value={formatIDR(summary.budget_projects).replace("Rp ", "")} sub="proyek fisik" />
        </div>
        {showPrograms && (
          <div className="flex gap-1 mt-3 p-0.5 rounded-lg bg-slate-900/80 border border-slate-800">
            {[["proyek", "Pembangunan", HardHat], ["program", "Program unggulan", Sparkles]].map(([id, label, Icon]) => (
              <button key={id} onClick={() => setTab(id)} data-testid={`berjalan-tab-${id}`}
                className={`flex-1 text-xs py-1.5 rounded-md flex items-center justify-center gap-1.5 ${tab === id ? "bg-gradient-to-r from-violet-600/80 via-blue-600/70 to-teal-500/70 text-white" : "text-slate-400 hover:text-slate-200"}`}>
                <Icon size={12} /> {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-slim p-2">
        {(tab === "proyek" || !showPrograms) ? (
          list.length ? list.map((p) => <ProjectCard key={p.id} p={p} onClick={onProjectClick} />)
            : <div className="p-6 text-center text-xs text-slate-500">Belum ada proyek tayang untuk {year}. Tambahkan lewat Panel Admin.</div>
        ) : (
          <div className="grid gap-2">{programs.map((g) => <ProgramCard key={g.id} g={g} />)}</div>
        )}
      </div>

      <Link to="/capaian-kinerja" className="m-2 mt-0 rounded-lg px-3 py-2.5 bg-violet-500/10 border border-violet-500/30 text-xs text-violet-100 hover:bg-violet-500/20 flex items-center gap-2" data-testid="berjalan-capaian-link">
        <TrendingUp size={14} className="text-teal-300" /> Capaian kinerja 2024–2025 <ChevronRight size={14} className="ml-auto" />
      </Link>
    </aside>
  );
}
