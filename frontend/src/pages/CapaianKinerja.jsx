import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowDownRight, ArrowUpRight, Minus, ExternalLink, Printer, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { publicAxios } from "@/lib/api";
import { sectorById } from "@/lib/constants";
import { CAPAIAN_GROUPS, CAPAIAN_HEADLINES, CAPAIAN_EXCLUDED, CAPAIAN_UPDATED } from "@/data/capaianKinerja";

const YEARS = [2023, 2024, 2025];

const fmt = (v, unit) => {
  if (typeof v !== "number") return v;
  if (unit === "jiwa" || unit === "unit" || unit === "unit usaha" || unit === "peserta didik") return v.toLocaleString("id-ID");
  return v.toLocaleString("id-ID", { maximumFractionDigits: 2 });
};

// Arah perubahan dari tahun terakhir yang tersedia dibanding sebelumnya.
const trend = (item) => {
  const ys = YEARS.filter((y) => typeof item.values[y] === "number");
  if (ys.length < 2) return null;
  const a = item.values[ys[ys.length - 2]], b = item.values[ys[ys.length - 1]];
  if (a === b) return { dir: "flat", good: null, from: ys[ys.length - 2], to: ys[ys.length - 1], delta: 0 };
  const up = b > a;
  const good = item.better === "neutral" ? null : (item.better === "up") === up;
  const delta = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : 0;
  return { dir: up ? "up" : "down", good, from: ys[ys.length - 2], to: ys[ys.length - 1], delta };
};

const TrendBadge = ({ t }) => {
  if (!t) return null;
  const Icon = t.dir === "up" ? ArrowUpRight : t.dir === "down" ? ArrowDownRight : Minus;
  const cls = t.good === null ? "text-slate-300 border-slate-600 bg-slate-800/60"
    : t.good ? "text-emerald-300 border-emerald-500/40 bg-emerald-950/50" : "text-amber-300 border-amber-500/40 bg-amber-950/40";
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10px] mono px-1.5 py-0.5 rounded border ${cls}`} title={`${t.from} → ${t.to}`}>
      <Icon size={11} />{Math.abs(t.delta).toLocaleString("id-ID", { maximumFractionDigits: 1 })}%
    </span>
  );
};

const IndicatorCard = ({ item, color }) => {
  const ys = YEARS.filter((y) => item.values[y] !== undefined);
  const nums = ys.map((y) => item.values[y]).filter((v) => typeof v === "number");
  const max = Math.max(...nums, ...(item.targets ? Object.values(item.targets) : []), 0);
  const t = trend(item);
  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 flex flex-col break-inside-avoid" data-testid="capaian-card">
      <div className="flex items-start justify-between gap-2">
        <div className="text-sm text-slate-100 font-medium leading-snug">{item.label}</div>
        <TrendBadge t={t} />
      </div>
      <div className="mt-3 space-y-2 flex-1">
        {ys.map((y, i) => {
          const v = item.values[y];
          const last = i === ys.length - 1;
          const w = typeof v === "number" && max > 0 ? Math.max(4, (v / max) * 100) : 100;
          return (
            <div key={y} className="grid grid-cols-[38px_1fr] items-center gap-2">
              <span className={`mono text-[11px] ${last ? "text-slate-100" : "text-slate-500"}`}>{y}</span>
              <div className="flex items-center gap-2 min-w-0">
                {typeof v === "number" ? (
                  <div className="h-2 rounded-full flex-1 bg-slate-800 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${w}%`, background: last ? color : "#475569" }} />
                  </div>
                ) : <div className="flex-1" />}
                <span className={`mono text-sm whitespace-nowrap ${last ? "text-slate-50 font-bold" : "text-slate-400"}`}>{fmt(v, item.unit)}</span>
              </div>
              {item.targets?.[y] !== undefined && <span className="col-start-2 text-[10px] text-slate-500 mono -mt-1">target {fmt(item.targets[y])}</span>}
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between gap-2 text-[10px] text-slate-500">
        <span>{item.unit ? `${item.unit} · ` : ""}{item.opd}{item.computed ? " · diolah" : ""}</span>
        <a href={item.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-teal-400 hover:text-teal-300 print:hidden">data <ExternalLink size={10} /></a>
      </div>
      {item.note && <div className="text-[10px] text-slate-500 mt-1 leading-snug">{item.note}</div>}
    </div>
  );
};

export default function CapaianKinerja() {
  const { data: st } = useQuery({ queryKey: ["settings"], queryFn: () => publicAxios.get("/public/settings").then((r) => r.data) });
  const { data: hl } = useQuery({
    queryKey: ["public", "highlights", st?.active_year],
    queryFn: () => publicAxios.get("/public/highlights", { params: { year: st?.active_year } }).then((r) => r.data),
    enabled: !!st,
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="max-w-[1240px] mx-auto px-6 py-10" data-testid="capaian-kinerja-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-violet-300 mono">Capaian Kinerja · Kabupaten Tangerang</div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-50 mt-1">Capaian Kerja 2024–2025</h1>
            <p className="text-slate-400 mt-3 max-w-2xl">
              Indikator kinerja daerah dari data resmi OPD di portal Satu Data Kabupaten Tangerang.
              {st?.leader_name && <> Pemerintahan Bupati <b className="text-slate-200">{st.leader_name}</b> dan Wakil Bupati <b className="text-slate-200">{st.deputy_name}</b>.</>}
            </p>
          </div>
          <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-violet-500/60" data-testid="capaian-print">
            <Printer size={15} /> Cetak / simpan PDF
          </button>
        </div>

        <section className="grid gap-3 grid-cols-2 lg:grid-cols-4 mt-8">
          {CAPAIAN_HEADLINES.map((h) => (
            <div key={h.label} className="rounded-xl p-5 border border-violet-500/30 bg-gradient-to-br from-violet-600/15 via-blue-600/10 to-teal-500/10">
              <div className="text-[10px] uppercase tracking-widest text-violet-200 mono">{h.label}</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white mt-1">{h.value}</div>
              <div className="text-xs text-slate-300 mt-1">{h.sub}</div>
            </div>
          ))}
        </section>

        <div className="mt-6 flex flex-wrap gap-4 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> membaik</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500" /> perlu perhatian</span>
          <span>Persentase pada lencana = perubahan dari tahun sebelumnya.</span>
        </div>

        {CAPAIAN_GROUPS.map((g) => {
          const sec = sectorById(g.sector);
          return (
            <section key={g.id} className="mt-10" data-testid={`capaian-group-${g.id}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-6 rounded-full" style={{ background: sec.color }} />
                <h2 className="text-xl font-bold text-slate-50">{g.title}</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it) => <IndicatorCard key={it.label} item={it} color={sec.color} />)}
              </div>
            </section>
          );
        })}

        {hl && (
          <Link to="/" className="mt-12 block rounded-xl border border-teal-500/30 bg-teal-950/20 p-5 hover:border-teal-400/60 print:hidden" data-testid="capaian-to-berjalan">
            <div className="text-[10px] uppercase tracking-widest text-teal-300 mono">Berlanjut di {hl.year}</div>
            <div className="text-lg font-bold text-slate-50 mt-1">{hl.summary.projects} pembangunan dan {hl.summary.programs} program unggulan sedang berjalan</div>
            <div className="text-sm text-slate-400 mt-1 inline-flex items-center gap-1">Lihat di peta beranda <ChevronRight size={14} /></div>
          </Link>
        )}

        <section className="mt-10 rounded-xl border border-slate-800 bg-slate-900/50 p-5 text-xs text-slate-400 leading-relaxed">
          <div className="font-semibold text-slate-200 text-sm">Catatan data</div>
          <p className="mt-2">Sumber: <a className="text-teal-400" href="https://opendata.tangerangkab.go.id" target="_blank" rel="noreferrer">opendata.tangerangkab.go.id</a>, diunduh {CAPAIAN_UPDATED}. Angka disalin dari file CSV tiap OPD; kartu bertanda “diolah” dijumlahkan atau dihitung dari data per kecamatan/puskesmas. Tahun yang kosong berarti datanya belum terbit di portal.</p>
          <p className="mt-2">Tidak ditampilkan karena angka di sumber perlu dikonfirmasi:</p>
          <ul className="list-disc ml-5 mt-1 space-y-0.5">{CAPAIAN_EXCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
