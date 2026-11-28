import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { imageSrc, imageSrcSet } from "../../lib/images.ts";
import type { ProjectImage } from "../../types/content.ts";

interface GalleryProps {
  images: ProjectImage[];
  /** Used in accessible names, e.g. "Charity platform admin panel". */
  label: string;
}

/**
 * Screenshot thumbnails that open a lightbox.
 *
 * The lightbox is a native <dialog> opened with showModal(): it traps focus,
 * closes on Escape, makes the page behind it inert, and returns focus to the
 * thumbnail that opened it. It is closed in the prerendered markup; all state
 * changes happen in event handlers and effects.
 */
export const Gallery = ({ images, label }: GalleryProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  // +1 when moving forward, -1 backward: picks the slide direction.
  const [direction, setDirection] = useState(1);
  const count = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (current !== null && !dialog.open) {
      dialog.showModal();
    } else if (current === null && dialog.open) {
      dialog.close();
    }
  }, [current]);

  const open = (index: number) => {
    setDirection(1);
    setCurrent(index);
  };

  const step = (delta: number) => {
    setDirection(delta);
    setCurrent((index) => (index === null ? index : (index + delta + count) % count));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const image = current === null ? null : images[current];

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((item, index) => (
          <li key={item.file}>
            <button
              type="button"
              className="group block w-full cursor-zoom-in border border-line bg-panel transition-colors hover:border-ink"
              aria-label={`Open screenshot ${index + 1} of ${count}: ${item.alt}`}
              onClick={() => open(index)}
            >
              <img
                src={imageSrc(item)}
                srcSet={imageSrcSet(item)}
                sizes="(min-width: 1120px) 520px, (min-width: 640px) 45vw, 100vw"
                width={item.width}
                height={item.height}
                alt=""
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-opacity group-hover:opacity-90"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${label}: screenshots`}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/80 open:flex"
        onClose={() => setCurrent(null)}
        onKeyDown={onKeyDown}
        onClick={(event) => {
          // A click on the backdrop (the dialog itself, not its content) closes it.
          if (event.target === event.currentTarget) {
            setCurrent(null);
          }
        }}
      >
        <AnimatePresence>
          {image && current !== null ? (
            <motion.div
              key="lightbox"
              className="m-auto flex w-full max-w-[1280px] flex-col gap-3 p-4 md:p-8"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between gap-4 bg-paper px-4 text-sm text-ink">
                <p aria-live="polite">
                  {current + 1} / {count}
                </p>
                <button
                  type="button"
                  className="inline-flex size-11 items-center justify-center hover:text-accent"
                  aria-label="Close"
                  onClick={() => setCurrent(null)}
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="relative overflow-hidden bg-panel">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.img
                    key={image.file}
                    custom={direction}
                    src={`/projects/${image.file}-1920.webp`}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    className="block h-auto max-h-[78vh] w-full object-contain"
                    variants={{
                      enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
                      center: { opacity: 1, x: 0 },
                      exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-4 bg-paper px-4 py-1 text-sm text-ink">
                <p className="text-pretty">{image.alt}</p>
                {count > 1 ? (
                  <div className="flex shrink-0">
                    <button
                      type="button"
                      className="inline-flex size-11 items-center justify-center hover:text-accent"
                      aria-label="Previous screenshot"
                      onClick={() => step(-1)}
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="inline-flex size-11 items-center justify-center hover:text-accent"
                      aria-label="Next screenshot"
                      onClick={() => step(1)}
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </dialog>
    </>
  );
};
