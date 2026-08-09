import { useEffect, useState } from "react";
import "../shared.css";
import "./MemoryAlbum.global.css";
import "./MemoryAlbum.css";

type AlbumPhoto = {
  src: string;
  alt: string;
  caption: string;
};

const album: AlbumPhoto[] = [
  {
    src: "/assets/album/anh-1.jpg",
    alt: "Quyên mặc áo cử nhân",
    caption: "Ngày mình chính thức khoác lên chiếc áo cử nhân.",
  },
  {
    src: "/assets/album/anh-2.jpg",
    alt: "Quyên cầm bó hoa tốt nghiệp",
    caption: "Một bó hoa, thật nhiều yêu thương.",
  },
  {
    src: "/assets/album/anh-3.jpg",
    alt: "Khoảnh khắc thanh xuân của Quyên",
    caption: "Thanh xuân được gói lại trong một tấm hình.",
  },
  {
    src: "/assets/album/anh-4.png",
    alt: "Quyên trong ngày tốt nghiệp",
    caption: "Hôm nay mình đã làm được rồi!",
  },
  {
    src: "/assets/album/anh-5.jpg",
    alt: "Quyên bên những người thân yêu",
    caption: "Cảm ơn những người luôn ở bên cạnh mình.",
  },
  {
    src: "/assets/album/anh-6.jpg",
    alt: "Khoảnh khắc khép lại thời sinh viên",
    caption: "Khép lại một chương thật đẹp.",
  },
  {
    src: "/assets/album/anh-7.png",
    alt: "Quyên sẵn sàng cho hành trình mới",
    caption: "Và sẵn sàng cho những hành trình mới.",
  },
  {
    src: "/assets/album/anh-8.jpg",
    alt: "Ảnh kỷ niệm Class of 2026",
    caption: "Class of 2026 ✦",
  },
];

export default function MemoryAlbum() {
  const [selected, setSelected] = useState<number | null>(null);

  const showPrevious = () => {
    setSelected((current) =>
      current === null ? null : (current - 1 + album.length) % album.length,
    );
  };

  const showNext = () => {
    setSelected((current) =>
      current === null ? null : (current + 1) % album.length,
    );
  };

  useEffect(() => {
    if (selected === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <section className="album-section" aria-labelledby="album-title">
      <header className="album-heading">
        <h2 id="album-title">Album kỷ niệm</h2>
        <p>Một vài lát cắt nhỏ của hành trình đã đưa Quyên đến ngày hôm nay.</p>
      </header>

      <div className="album-grid">
        {album.map((photo, index) => (
          <button
            className={`polaroid polaroid-${index + 1}`}
            type="button"
            onClick={() => setSelected(index)}
            key={photo.src}
            aria-label={`Mở ảnh: ${photo.caption}`}
          >
            <span className="polaroid-photo">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </span>

            <span className="polaroid-caption">{photo.caption}</span>

            <i aria-hidden="true">
              {index % 3 === 0 ? "✦" : index % 3 === 1 ? "♥" : "☺"}
            </i>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className="album-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh kỷ niệm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <button
            className="album-lightbox-close"
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Đóng ảnh"
            autoFocus
          >
            ×
          </button>

          <button
            className="album-lightbox-arrow album-lightbox-prev"
            type="button"
            onClick={showPrevious}
            aria-label="Xem ảnh trước"
          >
            ‹
          </button>

          <figure className="album-lightbox-card">
            <img src={album[selected].src} alt={album[selected].alt} />

            <figcaption>{album[selected].caption}</figcaption>
          </figure>

          <button
            className="album-lightbox-arrow album-lightbox-next"
            type="button"
            onClick={showNext}
            aria-label="Xem ảnh tiếp theo"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
