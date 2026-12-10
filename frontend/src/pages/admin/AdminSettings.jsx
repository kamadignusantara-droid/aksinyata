import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { publicAxios } from "@/lib/api";
import { useAdminApi, errMsg } from "./useAdminApi";
import { ImageField } from "./FieldInput";

const KEYS = [
  "active_year", "hero_title", "hero_subtitle", "tagline",
  "leader_name", "leader_title", "deputy_name", "deputy_title", "leader_photo_url", "banner_photo_url",
  "show_programs_on_home", "show_all_years_on_map",
  "pemkab_complaint_url", "pemkab_complaint_label", "methodology",
];

const Section = ({ title, hint, children }) => (
  <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
    <h2 className="font-semibold text-slate-100">{title}</h2>
    {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    <div className="grid gap-4 sm:grid-cols-2 mt-4">{children}</div>
  </section>
);

const Field = ({ label, wide, children }) => (
  <div className={wide ? "sm:col-span-2" : ""}>
    <Label className="text-xs text-slate-400">{label}</Label>
    <div className="mt-1.5">{children}</div>
  </div>
);

export default function AdminSettings() {
  const api = useAdminApi();
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["settings"], queryFn: async () => (await publicAxios.get("/public/settings")).data });
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (data) setForm(Object.fromEntries(KEYS.map((k) => [k, data[k] ?? (typeof data[k] === "boolean" ? false : "")])));
  }, [data]);
  const set = (k) => (e) => setForm({ ...form, [k]: e?.target ? e.target.value : e });
  const cls = "bg-slate-900 border-slate-700";

  const save = async () => {
    setSaving(true);
    try {
      const body = { ...form, active_year: form.active_year ? Number(form.active_year) : null };
      await api.put("/admin/settings", body);
      qc.invalidateQueries({ queryKey: ["settings"] });
      qc.invalidateQueries({ queryKey: ["public"] });
      toast.success("Pengaturan tersimpan");
    } catch (e) { toast.error(errMsg(e)); } finally { setSaving(false); }
  };

  return (
    <div className="max-w-3xl" data-testid="admin-page-settings">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-50">Pengaturan</h1>
      <p className="text-sm text-slate-400 mt-1">Atur apa yang tampil di halaman depan. Perubahan langsung terlihat setelah disimpan.</p>
      <div className="grid gap-5 mt-6">
        <Section title="Tampilan beranda" hint="Beranda menampilkan proyek & program pada tahun aktif.">
          <Field label="Tahun aktif"><Input type="number" className={cls} value={form.active_year ?? ""} onChange={set("active_year")} data-testid="settings-active-year" /></Field>
          <Field label="Peta menampilkan semua tahun">
            <div className="flex items-center gap-2 h-10"><Switch checked={!!form.show_all_years_on_map} onCheckedChange={set("show_all_years_on_map")} /><span className="text-xs text-slate-400">{form.show_all_years_on_map ? "Semua tahun" : "Hanya tahun aktif"}</span></div>
          </Field>
          <Field label="Judul besar beranda" wide><Input className={cls} value={form.hero_title ?? ""} onChange={set("hero_title")} data-testid="settings-hero-title" /></Field>
          <Field label="Kalimat pengantar" wide><Textarea rows={2} className={cls} value={form.hero_subtitle ?? ""} onChange={set("hero_subtitle")} /></Field>
          <Field label="Visi / tagline" wide><Input className={cls} value={form.tagline ?? ""} onChange={set("tagline")} /></Field>
          <Field label="Tampilkan kartu Program Unggulan di beranda">
            <div className="flex items-center gap-2 h-10"><Switch checked={!!form.show_programs_on_home} onCheckedChange={set("show_programs_on_home")} /><span className="text-xs text-slate-400">{form.show_programs_on_home ? "Tampil" : "Sembunyi"}</span></div>
          </Field>
        </Section>

        <Section title="Pimpinan daerah" hint="Tampil di panel beranda dan halaman Capaian Kinerja.">
          <Field label="Nama Bupati"><Input className={cls} value={form.leader_name ?? ""} onChange={set("leader_name")} /></Field>
          <Field label="Jabatan"><Input className={cls} value={form.leader_title ?? ""} onChange={set("leader_title")} /></Field>
          <Field label="Nama Wakil Bupati"><Input className={cls} value={form.deputy_name ?? ""} onChange={set("deputy_name")} /></Field>
          <Field label="Jabatan"><Input className={cls} value={form.deputy_title ?? ""} onChange={set("deputy_title")} /></Field>
          <Field label="Foto pimpinan (resmi)" wide><ImageField value={form.leader_photo_url} onChange={set("leader_photo_url")} testId="settings-leader-photo" /></Field>
          <Field label="Foto banner beranda (lanskap)" wide><ImageField value={form.banner_photo_url} onChange={set("banner_photo_url")} testId="settings-banner-photo" /></Field>
        </Section>

        <Section title="Pengaduan & metodologi">
          <Field label="Link kanal pengaduan resmi Pemkab"><Input className={cls} value={form.pemkab_complaint_url ?? ""} onChange={set("pemkab_complaint_url")} data-testid="settings-complaint-url" /></Field>
          <Field label="Label tombol pengaduan"><Input className={cls} value={form.pemkab_complaint_label ?? ""} onChange={set("pemkab_complaint_label")} data-testid="settings-complaint-label" /></Field>
          <Field label="Metodologi data (tampil di Data & Laporan)" wide><Textarea rows={5} className={cls} value={form.methodology ?? ""} onChange={set("methodology")} data-testid="settings-methodology" /></Field>
        </Section>

        <Button onClick={save} disabled={saving} className="w-fit bg-gradient-to-r from-violet-600 via-blue-600 to-teal-500 hover:brightness-110 text-white" data-testid="settings-save-btn">{saving ? "Menyimpan..." : "Simpan pengaturan"}</Button>
      </div>
    </div>
  );
}
