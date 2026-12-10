import { useState } from "react";
import { Plus, X, ArrowLeft, ArrowRight, Link2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SECTORS, VERIFICATION_LIST } from "@/lib/constants";
import { publicAxios, absUrl } from "@/lib/api";
import { useAdminApi, errMsg } from "./useAdminApi";

const useKecamatan = () =>
  useQuery({ queryKey: ["kecamatan"], queryFn: async () => (await publicAxios.get("/public/kecamatan")).data });

const SelectField = ({ value, onChange, options, testId }) => (
  <Select value={value || undefined} onValueChange={onChange}>
    <SelectTrigger className="bg-slate-900 border-slate-700" data-testid={testId}><SelectValue placeholder="Pilih..." /></SelectTrigger>
    <SelectContent className="max-h-72">
      {options.map((o) => <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>)}
    </SelectContent>
  </Select>
);

const ImageField = ({ value, onChange, testId }) => {
  const api = useAdminApi();
  const [busy, setBusy] = useState(false);
  const upload = async (file) => {
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/admin/upload", fd);
      onChange(data.url);
      toast.success("Foto terunggah");
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="flex items-center gap-3">
      {value ? <img src={absUrl(value)} alt="" className="w-20 h-14 object-cover rounded border border-slate-700" data-testid={`${testId}-preview`} /> : <div className="w-20 h-14 rounded border border-dashed border-slate-700 grid place-items-center text-[10px] text-slate-500">Belum ada</div>}
      <div className="flex flex-col gap-1">
        <input type="file" accept="image/*" disabled={busy} onChange={(e) => upload(e.target.files?.[0])} className="text-xs text-slate-400 file:mr-2 file:rounded file:border-0 file:bg-slate-800 file:px-2 file:py-1 file:text-slate-200" data-testid={testId} />
        {busy && <span className="text-xs text-teal-300">Mengunggah...</span>}
        {value && !busy && <button type="button" onClick={() => onChange("")} className="text-xs text-rose-300 text-left" data-testid={`${testId}-remove`}>Hapus foto</button>}
      </div>
    </div>
  );
};

const uploadFiles = async (api, files) => {
  const urls = [];
  for (const file of files) {
    if (file.size > 4 * 1024 * 1024) { toast.error(`${file.name}: maksimal 4 MB`); continue; }
    const fd = new FormData();
    fd.append("file", file);
    const { data } = await api.post("/admin/upload", fd);
    urls.push(data.url);
  }
  return urls;
};

// Galeri: unggah banyak foto sekaligus, tempel link foto, atur urutan.
const GalleryField = ({ value, onChange, testId }) => {
  const api = useAdminApi();
  const list = Array.isArray(value) ? value : [];
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState("");
  const add = async (files) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      const urls = await uploadFiles(api, [...files]);
      onChange([...list, ...urls]);
      if (urls.length) toast.success(`${urls.length} foto terunggah`);
    } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    const n = [...list];
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
  };
  return (
    <div className="rounded-lg border border-slate-800 p-3" data-testid={testId}>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {list.map((u, i) => (
          <div key={u + i} className="relative group">
            <img src={absUrl(u)} alt="" className="w-full aspect-[4/3] object-cover rounded border border-slate-700" />
            {i === 0 && <span className="absolute top-1 left-1 text-[9px] px-1 rounded bg-violet-600 text-white">Utama</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between p-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60">
              <button type="button" onClick={() => move(i, -1)} aria-label="geser kiri"><ArrowLeft size={12} /></button>
              <button type="button" onClick={() => onChange(list.filter((_, k) => k !== i))} className="text-rose-300" aria-label="hapus"><X size={12} /></button>
              <button type="button" onClick={() => move(i, 1)} aria-label="geser kanan"><ArrowRight size={12} /></button>
            </div>
          </div>
        ))}
        <label className="aspect-[4/3] rounded border border-dashed border-slate-600 grid place-items-center text-[11px] text-slate-400 cursor-pointer hover:border-teal-400 hover:text-teal-300 text-center px-1">
          <input type="file" accept="image/*" multiple className="hidden" disabled={busy} onChange={(e) => add(e.target.files)} />
          {busy ? "Mengunggah..." : <span className="flex flex-col items-center gap-1"><Plus size={16} />Tambah foto</span>}
        </label>
      </div>
      <div className="flex gap-2 mt-2">
        <Input placeholder="atau tempel link foto (https://...)" value={link} onChange={(e) => setLink(e.target.value)} className="h-8 text-xs bg-slate-900 border-slate-700" />
        <button type="button" onClick={() => { if (link.startsWith("http")) { onChange([...list, link.trim()]); setLink(""); } }} className="px-2 rounded border border-slate-700 text-xs text-slate-300 flex items-center gap-1"><Link2 size={12} /> Tambah</button>
      </div>
      <p className="text-[10px] text-slate-500 mt-1.5">Bisa pilih banyak foto sekaligus (maks. 4 MB per foto). Foto pertama jadi foto utama bila foto sampul kosong.</p>
    </div>
  );
};

// Angka capaian program: daftar label / nilai / satuan.
const MetricsField = ({ value, onChange, testId }) => {
  const list = Array.isArray(value) ? value : [];
  const set = (i, k, v) => onChange(list.map((m, j) => (j === i ? { ...m, [k]: v } : m)));
  return (
    <div className="grid gap-2" data-testid={testId}>
      {list.map((m, i) => (
        <div key={i} className="grid grid-cols-[1fr_110px_120px_28px] gap-2">
          <Input placeholder="Label (mis. Penerima 2026)" value={m.label ?? ""} onChange={(e) => set(i, "label", e.target.value)} className="h-9 bg-slate-900 border-slate-700" />
          <Input placeholder="Nilai" type="number" step="any" value={m.value ?? ""} onChange={(e) => set(i, "value", e.target.value === "" ? "" : Number(e.target.value))} className="h-9 bg-slate-900 border-slate-700" />
          <Input placeholder="Satuan" value={m.unit ?? ""} onChange={(e) => set(i, "unit", e.target.value)} className="h-9 bg-slate-900 border-slate-700" />
          <button type="button" onClick={() => onChange(list.filter((_, j) => j !== i))} className="text-rose-300" aria-label="hapus"><X size={14} /></button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, { label: "", value: "", unit: "" }])} className="w-fit text-xs text-teal-300 flex items-center gap-1"><Plus size={12} /> Tambah angka</button>
    </div>
  );
};

// Tahapan proyek: label + selesai/belum.
const StagesField = ({ value, onChange, testId }) => {
  const list = Array.isArray(value) ? value : [];
  return (
    <div className="grid gap-2" data-testid={testId}>
      {list.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <Switch checked={!!s.done} onCheckedChange={(v) => onChange(list.map((x, j) => (j === i ? { ...x, done: v } : x)))} />
          <Input value={s.label ?? ""} onChange={(e) => onChange(list.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} className="h-9 bg-slate-900 border-slate-700" placeholder="Nama tahap" />
          <button type="button" onClick={() => onChange(list.filter((_, j) => j !== i))} className="text-rose-300" aria-label="hapus"><X size={14} /></button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, { label: "", done: false }])} className="w-fit text-xs text-teal-300 flex items-center gap-1"><Plus size={12} /> Tambah tahap</button>
    </div>
  );
};

export const FieldInput = ({ field, value, onChange }) => {
  const { data: kec = [] } = useKecamatan();
  const testId = `field-${field.key}`;
  const cls = "bg-slate-900 border-slate-700";
  switch (field.type) {
    case "textarea":
      return <Textarea rows={3} className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} data-testid={testId} />;
    case "sector":
      return <SelectField value={value} onChange={onChange} testId={testId} options={SECTORS.map((s) => ({ id: s.id, label: s.name }))} />;
    case "kecamatan":
      return <SelectField value={value} onChange={onChange} testId={testId} options={kec.map((k) => ({ id: k.id, label: k.name }))} />;
    case "verification":
      return <SelectField value={value} onChange={onChange} testId={testId} options={VERIFICATION_LIST} />;
    case "select":
      return <SelectField value={value} onChange={onChange} testId={testId} options={field.options} />;
    case "image":
      return <ImageField value={value} onChange={onChange} testId={testId} />;
    case "gallery":
      return <GalleryField value={value} onChange={onChange} testId={testId} />;
    case "metrics":
      return <MetricsField value={value} onChange={onChange} testId={testId} />;
    case "stages":
      return <StagesField value={value} onChange={onChange} testId={testId} />;
    case "switch":
      return <div className="flex items-center gap-2 h-10"><Switch checked={!!value} onCheckedChange={onChange} data-testid={testId} /><span className="text-xs text-slate-400">{value ? "Ya" : "Tidak"}</span></div>;
    case "number":
      return <Input type="number" step="any" className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} data-testid={testId} />;
    case "date":
      return <Input type="date" className={cls} value={(value || "").slice(0, 10)} onChange={(e) => onChange(e.target.value)} data-testid={testId} />;
    default:
      return <Input className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} data-testid={testId} />;
  }
};

export { useKecamatan, ImageField, uploadFiles };
