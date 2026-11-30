import { useState, useCallback, useMemo, useEffect } from "react";
import type { MetaFunction } from "@remix-run/node";
import Layout from "../components/Layout/Layout";
import styles from "./gallery.module.scss";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { EASE_OUT, Reveal, fadeUp } from "../components/Motion/Motion";
import { FEATURED_IMAGES } from "../data/featuredImages";

export const meta: MetaFunction = () => {
  return [
    { title: "Gallery | The Aussie House Mahabalipuram" },
    {
      name: "description",
      content:
        "Browse the complete photo gallery of The Aussie House Mahabalipuram.",
    },
  ];
};

interface GalleryImage {
  id: string;
  src: string;
  /* smaller file for the grid; falls back to src */
  thumb: string;
  alt: string;
}

/*
  Removed images:
  1,2,3,4,5,7,11,12,13,14,15,16,36,40,42,46
*/

const AVAILABLE_IMAGES = [
  8, 6, 9, 10, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
  33, 34, 35, 37, 38, 39, 41, 43, 44, 45, 47, 48, 49, 50, 51, 52, 53, 54, 55,
  56, 57,
];

// Featured photos first, then the original property set
const GALLERY_IMAGES: GalleryImage[] = [
  ...FEATURED_IMAGES.map((img) => ({
    id: img.slug,
    src: img.src,
    thumb: img.thumb,
    alt: `${img.title} at The Aussie House Mahabalipuram: ${img.caption}`,
  })),
  ...AVAILABLE_IMAGES.map((imageNo) => {
    const src = `/assets/imgs/gallery/originalImage/house-${imageNo}.webp`;
    return {
      id: `house-${imageNo}`,
      src,
      thumb: src,
      alt: `The Aussie House Property View ${imageNo}`,
    };
  }),
];

// Lightbox image swap: slides in the direction of travel (0 = opened from grid)
const lightboxSlide: Variants = {
  enter: (dir: number) => ({
    x: dir * 80,
    opacity: 0,
    scale: dir === 0 ? 0.96 : 1,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
  exit: (dir: number) => ({
    x: dir * -80,
    opacity: 0,
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] },
  }),
};

const SWIPE_DISTANCE = 80;
const SWIPE_VELOCITY = 500;

export default function Gallery() {
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [direction, setDirection] = useState(0);

  const openModal = useCallback((src: string) => {
    setDirection(0);
    setZoomedSrc(src);
  }, []);

  const closeModal = useCallback(() => {
    setZoomedSrc(null);
  }, []);

  const nextImage = useCallback(() => {
    if (!zoomedSrc) return;

    const idx = GALLERY_IMAGES.findIndex((img) => img.src === zoomedSrc);

    const next = GALLERY_IMAGES[(idx + 1) % GALLERY_IMAGES.length];

    setDirection(1);
    setZoomedSrc(next.src);
  }, [zoomedSrc]);

  const prevImage = useCallback(() => {
    if (!zoomedSrc) return;

    const idx = GALLERY_IMAGES.findIndex((img) => img.src === zoomedSrc);

    const prev =
      GALLERY_IMAGES[(idx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length];

    setDirection(-1);
    setZoomedSrc(prev.src);
  }, [zoomedSrc]);

  const currentCount = useMemo(() => {
    if (!zoomedSrc) return "";

    const idx = GALLERY_IMAGES.findIndex((img) => img.src === zoomedSrc);

    return `${idx + 1} / ${GALLERY_IMAGES.length}`;
  }, [zoomedSrc]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedSrc(null);
        setVideoModalOpen(false);
      }

      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handler);

    return () => window.removeEventListener("keydown", handler);
  }, [nextImage, prevImage]);

  return (
    <Layout>
      {/* HERO */}
      <section className={styles.hero}>
        <motion.video
          className={styles.heroVideo}
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE_OUT }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/imgs/gallery/originalImage/house-1.webp"
        >
          <source
            src="/assets/videos/originalVideos/gallery-heroTeaser.mp4"
            type="video/mp4"
          />
        </motion.video>

        <div className={styles.heroOverlay} />

        <motion.div
          className={styles.heroContent}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
          }}
        >
          <motion.span className={styles.badge} variants={fadeUp}>🇦🇺 Visual Heritage Tour</motion.span>

          <motion.h1 variants={fadeUp}>Our Gallery</motion.h1>

          <motion.p variants={fadeUp}>
            Explore the beautifully designed spaces, luxury beachside rooms, and
            warm coastal interiors of The Aussie House Mahabalipuram.
          </motion.p>

          <motion.div variants={fadeUp}>
          <button
            className={styles.watchBtn}
            onClick={() => setVideoModalOpen(true)}
          >
            <span className={styles.watchIcon}>
              <span className={styles.playTriangle}>▶</span>
            </span>

            <span className={styles.watchText}>Watch Experience</span>
          </button>
          </motion.div>
        </motion.div>

        <div className={styles.heroWave}>
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="waveBrandGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(224, 91, 38, 0)" />
                <stop offset="15%" stopColor="var(--color-clay)" />
                <stop offset="50%" stopColor="rgba(255, 210, 170, 0.95)" />
                <stop offset="85%" stopColor="var(--color-clay)" />
                <stop offset="100%" stopColor="rgba(224, 91, 38, 0)" />
              </linearGradient>
            </defs>
            <path
              fill="#f7f5f1"
              d="
        M0,55
        C180,100 340,20 540,55
        C760,95 980,120 1200,55
        C1320,20 1400,35 1440,40
        L1440,120
        L0,120
        Z
      "
            />
            <path
              d="M0,55 C180,100 340,20 540,55 C760,95 980,120 1200,55 C1320,20 1400,35 1440,40"
              fill="none"
              stroke="url(#waveBrandGradient)"
              strokeWidth="2"
              className={styles.waveStrokePath}
            />
          </svg>
        </div>
      </section>

      {/* GALLERY EXPERIENCE */}
      <section className={styles.videoSection}>
        <div className={styles.videoContent}>
          <h2 className={styles.videoHeading}>
            Visual <span>Heritage</span> Tour
          </h2>

          <p>
            Take a cinematic walkthrough of The Aussie House Mahabalipuram and
            experience our premium beachside stay before exploring the complete
            gallery below.
          </p>

          <div className={styles.videoWrapper}>
            <video
              className={styles.galleryVideo}
              controls
              playsInline
              preload="metadata"
              poster="/assets/imgs/gallery/originalImage/videoCoverImg.png"
            >
              <source
                src="/assets/videos/originalVideos/gallery-hero.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className={styles.gridSection}>
        <Reveal className={styles.sectionHeader}>
          <h2 className="center">The Aussie House Collection</h2>

          <p>
            A curated showcase of our premium beachside property. Click any
            image to view in immersive theater mode.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {GALLERY_IMAGES.map((img, index) => (
            <Reveal key={img.id} delay={(index % 4) * 0.07}>
            <div
              className={styles.card}
              onClick={() => openModal(img.src)}
            >
              <div className={styles.aspectBox}>
                <img
                  src={img.thumb}
                  alt={img.alt}
                  loading={index < 8 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={index < 8 ? "high" : "auto"}
                  width={600}
                  height={600}
                  className={styles.image}
                />
              </div>

              <div className={styles.hoverOverlay}>View</div>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* IMAGE MODAL */}
      <AnimatePresence>
      {zoomedSrc && (
        <motion.div
          key="image-modal"
          className={styles.modal}
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          <div className={styles.counterBadge}>{currentCount}</div>

          <button
            className={styles.closeBtn}
            onClick={closeModal}
            aria-label="Close gallery"
          >
            <span className={styles.closeIcon}>✕</span>
            <span>Close</span>
          </button>

          <button
            className={`${styles.navBtn} ${styles.prevBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <motion.div
            className={styles.modalFrame}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE_OUT } }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
          >
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.img
                key={zoomedSrc}
                src={zoomedSrc}
                alt="Gallery Image"
                className={styles.modalImage}
                loading="eager"
                decoding="async"
                draggable={false}
                custom={direction}
                variants={lightboxSlide}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, { offset, velocity }) => {
                  if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) nextImage();
                  else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) prevImage();
                }}
              />
            </AnimatePresence>
          </motion.div>

          <button
            className={`${styles.navBtn} ${styles.nextBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </motion.div>
      )}
      </AnimatePresence>

      {/* VIDEO MODAL */}
      <AnimatePresence>
      {videoModalOpen && (
        <motion.div
          key="video-modal"
          className={styles.modal}
          onClick={() => setVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          <button
            className={styles.closeBtn}
            onClick={() => setVideoModalOpen(false)}
            aria-label="Close video"
          >
            <span className={styles.closeIcon}>✕</span>
            <span>Close</span>
          </button>

          <motion.div
            className={styles.videoModalFrame}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
          >
            <video
              controls
              autoPlay
              preload="auto"
              className={styles.videoPlayer}
            >
              <source
                src="/assets/videos/originalVideos/gallery-hero.mp4"
                type="video/mp4"
              />
            </video>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </Layout>
  );
}
