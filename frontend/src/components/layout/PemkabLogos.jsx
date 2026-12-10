// Logo resmi Pemkab Tangerang: lambang daerah + "Kabupaten Tangerang Gemilang".
// Ditaruh di kapsul putih agar warna asli logo tetap terbaca di latar gelap.
export default function PemkabLogos({ size = "md", className = "" }) {
  const h = { sm: "h-7", md: "h-9", lg: "h-12" }[size];
  return (
    <div className={`inline-flex items-center gap-2 rounded-lg bg-white px-2 py-1 shadow-sm ${className}`} data-testid="pemkab-logos">
      <img src="/logo/lambang-kab-tangerang.webp" alt="Lambang Kabupaten Tangerang" className={`${h} w-auto`} />
      <span className="w-px self-stretch bg-slate-200" />
      <img src="/logo/logo-tangerang-gemilang.webp" alt="Kabupaten Tangerang Gemilang" className={`${h} w-auto`} />
    </div>
  );
}
