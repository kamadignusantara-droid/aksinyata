import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Gallery from "@/components/media/Gallery";
import { Badge } from "@/components/ui/badge";
import { publicAxios } from "@/lib/api";
import { statusById, sectorById, formatIDR, formatNum, photosOf, formatDateID } from "@/lib/constants";
import { ArrowLeft, ExternalLink, Building2, Wallet, Calendar } from "lucide-react";

export default function ProgramDetail() {
  const { id } = useParams();
  const { data: g, isLoading } = useQuery({
    queryKey: ["public", "program", id],
    queryFn: () => publicAxios.get(`/public/programs/${id}`).then((r) => r.data),
    retry: false,
  });
  if (isLoading) return <div className="min-h-screen bg-slate-950 text-slate-400 grid place-items-center">Memuat…</div>;
  if (!g) return (<div className="min-h-screen bg-slate-950"><Navbar /><main className="p-10 text-center text-slate-400">Program tidak ditemukan.</main></div>);
  const s = statusById(g.status);
  const sec = sectorById(g.sector_id);
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="max-w-[1100px] mx-auto px-6 py-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-teal-300 mb-4"><ArrowLeft size={14} /> Beranda</Link>
        <div className="text-[10px] uppercase tracking-widest mono" style={{ color: sec.color }}>{sec.name}{g.category ? ` · ${g.category}` : ""}</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 mt-1">{g.name}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <Badge variant="outline" className={s.chip}>{s.label}</Badge>
          <span className="mono">Tahun {g.year}</span>
        </div>
        {g.description && <p className="text-slate-300 leading-relaxed mt-4 max-w-3xl text-lg">{g.description}</p>}

        {g.metrics?.length > 0 && (
          <section className="grid gap-3 grid-cols-2 lg:grid-cols-4 mt-6" data-testid="program-metrics">
            {g.metrics.map((m, i) => (
              <div key={i} className="rounded-xl bg-slate-900 border border-slate-800 p-5">
                <div className="mono font-extrabold text-3xl text-teal-300">{formatNum(m.value)}</div>
                <div className="text-xs text-slate-300 mt-1">{m.unit}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{m.label}</div>
              </div>
            ))}
          </section>
        )}

        <section className="grid gap-4 sm:grid-cols-3 mt-6 rounded-xl bg-slate-900 border border-slate-800 p-5 text-sm">
          <Info icon={<Wallet size={14} />} label="Anggaran" value={g.budget ? formatIDR(g.budget) : "-"} />
          <Info icon={<Building2 size={14} />} label="Penanggung jawab" value={g.opd || "-"} />
          <Info icon={<Calendar size={14} />} label="Diperbarui" value={formatDateID(g.updated_at)} />
        </section>

        {photosOf(g).length > 0 && <section className="mt-6"><Gallery photos={photosOf(g)} title={g.name} /></section>}

        {g.source_url && (
          <a href={g.source_url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm text-teal-300 hover:text-teal-200">
            Sumber: {g.source_label || g.source_url} <ExternalLink size={13} />
          </a>
        )}
      </main>
      <Footer />
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-500 mono">{icon}{label}</div>
      <div className="text-slate-100 mt-0.5">{value}</div>
    </div>
  );
}
