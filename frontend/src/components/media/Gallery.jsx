import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { absUrl } from "@/lib/api";

// Grid foto dengan tampilan layar penuh (cocok untuk presentasi).
export default function Gallery({ photos = [], title = "" }) {
  const [idx, setIdx] = useState(null);
  if (!photos.length) return null;
  const go = (d) => setIdx((i) => (i + d + photos.length) % photos.length);
  return (
    <>
      <div className={photos.length === 1 ? "max-w-3xl" : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2"} data-testid="photo-gallery">
        {photos.map((u, i) => (
          <button key={u + i} onClick={() => setIdx(i)} className={`relative overflow-hidden rounded-lg border border-slate-800 group ${i === 0 && photos.length > 2 ? "col-span-2 row-span-2" : ""}`}>
            <img src={absUrl(u)} alt={`${title} foto ${i + 1}`} loading="lazy" className="w-full h-full object-cover aspect-[4/3] group-hover:scale-[1.03] transition-transform" />
          </button>
        ))}
      </div>
      <Dialog open={idx !== null} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent className="max-w-5xl bg-black/95 border-slate-800 p-2">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {idx !== null && (
            <div className="relative">
              <img src={absUrl(photos[idx])} alt="" className="w-full max-h-[80vh] object-contain rounded" />
              {photos.length > 1 && (
                <>
                  <button onClick={() => go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white grid place-items-center" aria-label="sebelumnya"><ChevronLeft /></button>
                  <button onClick={() => go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white grid place-items-center" aria-label="berikutnya"><ChevronRight /></button>
                </>
              )}
              <div className="text-center text-xs text-slate-400 mt-2 mono">{idx + 1} / {photos.length}</div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
