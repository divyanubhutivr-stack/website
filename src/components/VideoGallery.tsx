"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { videos, type Video } from "@/content/catalog";
import { Modal } from "./Modal";

/** YouTube watch / share / shorts links → privacy-friendly embed URL. Anything else is treated as a video file. */
function youtubeEmbed(url: string) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0` : null;
}

function Player({ url, title }: { url: string; title: string }) {
  const yt = youtubeEmbed(url);
  return (
    <div className="overflow-hidden rounded-2xl bg-black">
      {yt ? (
        <iframe src={yt} title={title} className="aspect-video w-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <video src={url} controls autoPlay playsInline className="aspect-video w-full" />
      )}
    </div>
  );
}

/** A single "watch" button that opens the video in a pop-up. */
export function VideoButton({ url, title, label }: { url: string; title: string; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-plum"><Play size={16} /> {label}</button>
      <Modal open={open} onClose={() => setOpen(false)} title={title} wide>
        <Player url={url} title={title} />
      </Modal>
    </>
  );
}

const PLACEHOLDERS: Record<Video["kind"], string[]> = {
  experience: ["Visitors at Underwater Dwarka", "First reactions: Kailash Mansarovar", "A family at the Lucknow 7D Dome"],
  testimonial: ["Visitor testimonial", "Devotee testimonial", "Franchise partner testimonial"],
  demo: ["VR setup demo", "Dome demo", "3D Room demo"],
};

/** Clickable video tiles (brief §2): real visitor experiences and video testimonials. */
export function VideoGallery({ kind, dark }: { kind: Video["kind"]; dark?: boolean }) {
  const list = videos.filter((v) => v.kind === kind);
  const [active, setActive] = useState<Video | null>(null);

  if (!list.length) {
    return (
      <div className="swipe-row">
        {PLACEHOLDERS[kind].map((t) => (
          <div key={t} className={`relative flex aspect-video flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed p-4 text-center ${dark ? "border-white/20 text-white/60" : "border-plum-200 bg-white/60 text-ink/55"}`}>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-saffron-500/15 text-saffron-500"><Play size={20} /></span>
            <span className="tbd" title="Placeholder — to be supplied before launch">[Video: {t}]</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="swipe-row">
        {list.map((v) => (
          <button key={v.url} onClick={() => setActive(v)} className="group relative aspect-video overflow-hidden rounded-3xl bg-plum-800 text-left text-white">
            {v.poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-saffron-500 shadow-lg transition group-hover:scale-110"><Play size={22} className="ml-0.5" /></span>
            <span className="absolute bottom-4 left-4 right-4 font-semibold">{v.title}</span>
          </button>
        ))}
      </div>
      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title ?? ""} wide>
        {active && <Player url={active.url} title={active.title} />}
      </Modal>
    </>
  );
}
