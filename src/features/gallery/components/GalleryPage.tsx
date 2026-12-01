import { useMemo, useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Play,
  Video,
} from "lucide-react";
import { Modal } from "../../../shared/components/feedback/Modal";
import { usePageReveal } from "../../../shared/hooks/usePageReveal";
import {
  galleryItems,
  type GalleryItem,
} from "../../content/data/publicContent";
export function GalleryPage() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const categories = [
    "All",
    "Community",
    "Cultural",
    "Education",
    "Social",
    "Sports",
  ];
  const items = useMemo(
    () =>
      galleryItems.filter((i) => category === "All" || i.category === category),
    [category],
  );
  const move = (step: number) => {
    if (!selected) return;
    const index = items.findIndex((i) => i.id === selected.id);
    setSelected(items[(index + step + items.length) % items.length]);
  };
  const pageRef = usePageReveal([category]);
  return (
    <main ref={pageRef} className="public-page gallery-page modern-public-page">
      <section className="page-hero gallery-page-hero">
        <div className="page-shell">
          <p className="eyebrow light">
            <span /> Community memories
          </p>
          <h1>
            Moments that tell
            <br />
            <em>our shared story.</em>
          </h1>
          <p>
            Explore celebrations, service, learning and everyday connection.
          </p>
        </div>
      </section>
      <section className="gallery-browser page-shell">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">
              <span /> Photos and videos
            </p>
            <h2>Community gallery</h2>
          </div>
          <div className="gallery-filter">
            {categories.map((c) => (
              <button
                key={c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="gallery-masonry">
          {items.map((item, index) => (
            <button
              key={item.id}
              className={index % 5 === 0 ? "gallery-tall" : ""}
              onClick={() => setSelected(item)}
              style={{
                backgroundImage:
                  "linear-gradient(180deg,transparent 35%,#0b2922e8),url(" +
                  item.image +
                  ")",
              }}
            >
              <span>
                {item.type === "video" ? <Video /> : <Camera />}
                {item.category}
              </span>
              {item.type === "video" && (
                <i>
                  <Play />
                </i>
              )}
              <div>
                <small>
                  {item.album} · {item.date}
                </small>
                <strong>{item.title}</strong>
              </div>
            </button>
          ))}
        </div>
        <div className="album-row">
          <div>
            <FolderOpen />
            <span>
              <strong>
                {new Set(galleryItems.map((item) => item.album)).size} curated
                albums
              </strong>
              <small>Organised by event and activity</small>
            </span>
          </div>
          <p>
            Administrators can upload and manage media from the admin gallery
            workspace.
          </p>
        </div>
      </section>
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="gallery-lightbox">
            <div
              className="lightbox-image"
              style={{ backgroundImage: "url(" + selected.image + ")" }}
            >
              {selected.type === "video" && (
                <button aria-label="Play video">
                  <Play />
                </button>
              )}
            </div>
            <div className="lightbox-copy">
              <span>
                {selected.category} · {selected.date}
              </span>
              <h2>{selected.title}</h2>
              <p>{selected.album}</p>
              <div>
                <button onClick={() => move(-1)} aria-label="Previous image">
                  <ChevronLeft />
                </button>
                <button onClick={() => move(1)} aria-label="Next image">
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
