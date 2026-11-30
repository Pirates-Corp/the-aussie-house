import React, { useState, useEffect, useCallback, useRef } from "react";
import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import Layout from "../components/Layout/Layout";
import styles from "./_index.module.scss";
import seafoodImg from "../assets/imgs/seafood.jpg";
import shoreTemple from "../assets/imgs/shore-temple.jpeg";

import * as Lucide from "lucide-react";
import { FaInstagram , FaFacebook } from "react-icons/fa";
import { AnimatePresence, motion } from "motion/react";
import {
  EASE_OUT,
  Reveal,
  RevealGroup,
  RevealItem,
  fadeUp,
} from "../components/Motion/Motion";
import { FEATURED_IMAGES } from "../data/featuredImages";
const {
  MapPin,
  Sun,
  Bed,
  Wifi,
  Handshake,
  Users,
  Snowflake,
  Droplet,
  SquareParking,
  BrushCleaning,
  Star,
  ArrowRight,
  Compass,
  Waves,
  Plane,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} = Lucide;

// Carousel: the featured property photos
const CAROUSEL_IMAGES = FEATURED_IMAGES;
const AUTOPLAY_MS = 5500;

/* Circular distance between two slide indexes */
const slideDistance = (a: number, b: number, total: number) => {
  const d = Math.abs(a - b);
  return Math.min(d, total - d);
};

// Online booking partners (logos: Wikimedia Commons, served locally)
const BOOKING_PARTNERS = [
  {
    name: "Agoda",
    theme: "agoda",
    href: "https://www.agoda.com/the-aussie-house/hotel/mamallapuram-in.html",
    logo: "/assets/imgs/ota/agoda.svg",
    blurb:
      "Popular with international travellers. Compare room options and book securely with instant confirmation.",
    perks: ["Instant confirmation", "Secure payment"],
  },
  {
    name: "MakeMyTrip",
    theme: "makemytrip",
    href: "https://www.makemytrip.com/hotels/the_aussie_house-details-mahabalipuram.html",
    logo: "/assets/imgs/ota/makemytrip.svg",
    blurb:
      "India's go-to travel app. Book in a few taps with UPI, cards or wallets and manage your stay on the go.",
    perks: ["UPI & wallets", "Easy booking"],
  },
] as const;

export const meta: MetaFunction = () => {
  return [
    { title: "The Aussie House Mahabalipuram | Premium Beachside Homestay" },
    {
      name: "description",
      content:
        "Experience premium Australian-themed beach homestay in Mahabalipuram. Cozy rooms, sea-view terrace, high-speed WiFi, and warm hospitality just 800m from the beach.",
    },
    {
      name: "keywords",
      content:
        "Australian themed resort in Mahabalipuram, beach resort in Mahabalipuram, luxury stay near beach, affordable luxury resort, family-friendly resort, staycation in Mahabalipuram, beach view resort",
    },
  ];
};

export default function Index() {
  // ── Carousel state ──
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const totalSlides = CAROUSEL_IMAGES.length;
  const isPaused = isHovering || !isPlaying;
  const activeImage = CAROUSEL_IMAGES[currentSlide];

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide((index + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const nextSlide = useCallback(
    () => goToSlide(currentSlide + 1),
    [currentSlide, goToSlide],
  );
  const prevSlide = useCallback(
    () => goToSlide(currentSlide - 1),
    [currentSlide, goToSlide],
  );

  // Keep the active thumbnail centred in the filmstrip (scrolls the strip only, never the page)
  useEffect(() => {
    const strip = filmstripRef.current;
    const thumb = strip?.children[currentSlide] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
      behavior: "smooth",
    });
  }, [currentSlide]);

  const handleStageKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    },
    [nextSlide, prevSlide],
  );

  // Touch / swipe handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current === null) return;
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
      }
      touchStartX.current = null;
    },
    [nextSlide, prevSlide],
  );

  return (
    <Layout>
      {/* 1. HERO SECTION WITH SEAMLESS BRANDING */}
      <section className={styles.heroSection}>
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
          aria-hidden="true"
        >
          <source
            src="/assets/videos/home/originalVideos/heroTeaser.mp4"
            type="video/mp4"
          />
        </motion.video>

        {/* HERO CINEMATIC OVERLAY */}
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className="container">
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15, delayChildren: 0.25 } },
            }}
          >
            <motion.span variants={fadeUp}>🇦🇺 Warm Australian Coastal Living</motion.span>

            <motion.h1 variants={fadeUp}>The Aussie House Mahabalipuram</motion.h1>

            <motion.div className="hero-cta-buttons" variants={fadeUp}>
              <a href="#booking-section" className="btn btn-primary">
                Book Your Beach Stay
              </a>
            </motion.div>

            <motion.div className={styles.heroSocialLinks} variants={fadeUp}>
              <a
                href="https://www.instagram.com/the.aussie.house?igsh=czdranl6eTRxMWFv"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/share/1LqAd4F7L4/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebook size={18} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US / RESORT HIGHLIGHTS */}
      <section className="section-padding" id="about-highlight">
        <div className="container">
          <Reveal className={styles.highlightsHeader}>
            <h2 className="center">Why Choose The Aussie House</h2>
            <p>
              Experience the perfect balance of accessibility, tranquil beach
              living, and authentic Indian ocean charm tailored for
              international and domestic travelers.
            </p>
          </Reveal>

          <RevealGroup className="grid-3">
            {/* Highlight 1: Location */}
            <RevealItem fill>
            <div className={`${styles.highlightCard} hover-lift`}>
              <div className={styles.highlightIcon}>
                <MapPin size={28} />
              </div>
              <h3>Beachside Location</h3>
              <p>
                Just 800 meters from Mahabalipuram Beach with quick access to
                pristine shores and stunning coastal breezes.
              </p>
            </div>
            </RevealItem>

            {/* Highlight 2: Terrace */}
            <RevealItem fill>
            <div className={`${styles.highlightCard} hover-lift`}>
              <div className={styles.highlightIcon}>
                <Sun size={28} />
              </div>
              <h3>Beach-View Terrace</h3>
              <p>
                Spacious open-air terrace perfect for glorious sunrise views and
                peaceful evening sea breeze relaxation.
              </p>
            </div>
            </RevealItem>

            {/* Highlight 3: Rooms */}
            <RevealItem fill>
            <div className={`${styles.highlightCard} hover-lift`}>
              <div className={styles.highlightIcon}>
                <Bed size={28} />
              </div>
              <h3>Luxury Rooms</h3>
              <p>
                Thoughtfully styled Australian-themed interiors featuring cozy
                bedding, modern accents, and premium decor.
              </p>
            </div>
            </RevealItem>

            {/* Highlight 4: WiFi */}
            <RevealItem fill>
            <div className={`${styles.highlightCard} hover-lift`}>
              <div className={styles.highlightIcon}>
                <Wifi size={28} />
              </div>
              <h3>High-Speed WiFi</h3>
              <p>
                Complimentary, high-speed fiber internet throughout the property
                ideal for leisure, streaming, or remote work.
              </p>
            </div>
            </RevealItem>

            {/* Highlight 5: Hospitality */}
            <RevealItem fill>
            <div className={`${styles.highlightCard} hover-lift`}>
              <div className={styles.highlightIcon}>
                <Handshake size={28} />
              </div>
              <h3>Premium Hospitality</h3>
              <p>
                Hosted by seasoned specialists with 25+ years of personal guest
                service expertise ensuring complete comfort.
              </p>
            </div>
            </RevealItem>

            {/* Highlight 6: Audience */}
            <RevealItem fill>
            <div className={`${styles.highlightCard} hover-lift`}>
              <div className={styles.highlightIcon}>
                <Users size={28} />
              </div>
              <h3>Perfect For All</h3>
              <p>
                An ideal coastal destination for couples, families, digital
                nomads, solo wanderers, and heritage seekers.
              </p>
            </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* 3. ACCOMMODATION DETAIL BLOCK */}
      <section className={`section-padding ${styles.accomSection}`}>
        <div className="container">
          <div className="grid-2">
            <Reveal preset="left">
            <div
              className={`${styles.accomImageWrapper} ${styles.surfingRibbon}`}
            >
              <img
                src="/assets/imgs/gallery/featured/room-plum-retreat.webp"
                alt="Plum Retreat room at The Aussie House Mahabalipuram, with green fluted wall frames, a backlit egg mirror and white linen"
              />
            </div>
            </Reveal>
            <Reveal preset="right" className={styles.accomContent}>
              <span>✨ Refined Comfort & Value</span>
              <h2>Luxury & Affordable Accommodations</h2>
              <p>
                Whether you're seeking a romantic weekend getaway, a family
                vacation, or a peaceful solo retreat, our property offers the
                ultimate sanctuary. Our unique Australian-style interiors and
                relaxed coastal living atmosphere make every stay comfortable,
                memorable, and affordable.
              </p>
              <p>
                If you are searching for an affordable stay in Mahabalipuram or
                a peaceful beach homestay in Mahabalipuram, The Aussie House
                delivers the exact balance of premium comfort, prime location,
                and hospitality that feels like home.
              </p>
              <motion.ul
                className={styles.featuresList}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
                }}
              >
                {[
                  "Aussie Coastal Vibe",
                  "Pristine Interiors",
                  "Cozy Beach House Decor",
                  "Soundproof Rooms",
                ].map((feature) => (
                  <motion.li key={feature} variants={fadeUp}>
                    {feature}
                  </motion.li>
                ))}
              </motion.ul>
              <a href="#booking-section" className="btn btn-primary">
                View Availability
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. RESORT AMENITIES SECTION */}
      <section className={`section-padding ${styles.amenitiesSection}`}>
        <div className="container">
          <Reveal className={styles.highlightsHeader}>
            <h2 className="center">Resort Amenities</h2>
            <p>
              Everything you need for a comfortable beachside holiday,
              workation, or family gathering.
            </p>
          </Reveal>

          <RevealGroup className="grid-3">
            <RevealItem fill>
            <div className={`${styles.amenityCard} hover-lift`}>
              <div className={styles.amenityIcon}>
                <Waves size={32} />
              </div>
              <h4>Swimming Pool</h4>
              <p>
                Indoor pool with cascade fountains, perfect for a refreshing
                dip any time of day.
              </p>
            </div>
            </RevealItem>

            <RevealItem fill>
            <div className={`${styles.amenityCard} hover-lift`}>
              <div className={styles.amenityIcon}>
                <Plane size={32} />
              </div>
              <h4>Airport Pick & Drop</h4>
              <p>
                Hassle-free transfers to and from Chennai Airport, arranged on
                request.
              </p>
            </div>
            </RevealItem>

            <RevealItem fill>
            <div className={`${styles.amenityCard} hover-lift`}>
              <div className={styles.amenityIcon}>
                <Snowflake size={32} />
              </div>
              <h4>Air Conditioning</h4>
              <p>
                Fully air-conditioned luxury rooms to stay cool after a hot day
                on the beach.
              </p>
            </div>
            </RevealItem>

            <RevealItem fill>
            <div className={`${styles.amenityCard} hover-lift`}>
              <div className={styles.amenityIcon}>
                <Droplet size={32} />
              </div>
              <h4>Hot Water</h4>
              <p>
                Modern private bathrooms with round-the-clock hot water access.
              </p>
            </div>
            </RevealItem>

            <RevealItem fill>
            <div className={`${styles.amenityCard} hover-lift`}>
              <div className={styles.amenityIcon}>
                <SquareParking size={32} />
              </div>
              <h4>Free Parking</h4>
              <p>
                Secure, complimentary on-site parking for all our staying
                guests.
              </p>
            </div>
            </RevealItem>

            <RevealItem fill>
            <div className={`${styles.amenityCard} hover-lift`}>
              <div className={styles.amenityIcon}>
                <BrushCleaning size={32} />
              </div>
              <h4>Housekeeping</h4>
              <p>
                Daily cleaning and room service maintaining the highest hygienic
                standards.
              </p>
            </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* 5. OTA BOOKING INTEGRATIONS SECTION */}
      <section
        className={`section-padding ${styles.bookingSection}`}
        id="booking-section"
      >
        <div className="container">
          <Reveal className={styles.highlightsHeader}>
            <h2 className="center">Book Your Coastal Getaway</h2>
            <p style={{ color: "rgba(255, 255, 255, 0.9)" }}>
              We partner with the world's leading booking platforms to make your
              reservation secure, simple, and transparent. Click below to book
              directly on your platform of choice:
            </p>
          </Reveal>

          <RevealGroup className={styles.bookingGrid} stagger={0.12}>
            {BOOKING_PARTNERS.map((partner) => (
              <RevealItem fill preset="scaleIn" key={partner.name}>
                <a
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.otaCard} ${styles[partner.theme]}`}
                  aria-label={`Book The Aussie House on ${partner.name} (opens in a new tab)`}
                >
                  <div className={styles.otaLogo}>
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={220}
                      height={72}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.otaBody}>
                    <h3>{partner.name}</h3>
                    <p>{partner.blurb}</p>
                    <ul className={styles.otaPerks}>
                      {partner.perks.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>
                    <span className={styles.otaCta}>
                      Book on {partner.name} <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 6. FOUNDER PROFILE & PERSONAL HOSPITALITY */}
      <section className={`section-padding ${styles.founderSection}`}>
        <div className="container">
          <div className={styles.founderCard}>
            <Reveal preset="scaleIn" className={styles.founderImageContainer}>
              <img
                src="/assets/imgs/founder/gokul.webp"
                alt="Gokul - Founder of The Aussie House Resort Mahabalipuram"
              />
            </Reveal>
            <Reveal preset="right" delay={0.15} className={styles.founderInfo}>
              <span className={styles.founderBadge}>
                <Star size={14} /> PERSONALIZED GUEST SERVICE
              </span>
              <h3>Meet Your Host, Gokul</h3>
              <div className={styles.founderTitle}>
                Founder & Visionary of The Aussie House
              </div>
              <p>
                Born and raised in this historic coastal town, Mr Gokul is a
                frequent traveller who has flown to many countries. Inspired by
                his own travel experiences, he transformed an abandoned,
                infertile plot into a beautiful, serene retreat: this
                Australian-themed boutique hotel.
              </p>
              <p>
                A banking professional with a keen passion for hospitality, his
                vision is simple: budget-friendly accommodation delivered with a
                high standard of service and true Aussie spirit.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. NEARBY ATTRACTIONS (SEO STRATEGY) */}
      <section className="section-padding">
        <div className="container">
          <Reveal className={styles.highlightsHeader}>
            <h2 className="center">Explore Mahabalipuram</h2>
            <p>
              Mahabalipuram is one of Tamil Nadu's most cherished coastal
              heritage hubs. Staying with us grants you immediate access to
              famous sights and adventure spots:
            </p>
          </Reveal>

          <RevealGroup className="grid-3">
            {/* Attraction 1: Shore Temple */}
            <RevealItem fill>
            <div className={styles.attractionCard}>
              <img
                src={shoreTemple}
                alt="UNESCO Shore Temple near Aussie House Mahabalipuram"
              />
              <div className={styles.attractionOverlay}>
                <h4>UNESCO Shore Temple</h4>
                <p>
                  Stunning 8th-century stone temple standing tall on the
                  coastline. Perfect for morning cultural walks.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* Attraction 2: Surfing Spot */}
            <RevealItem fill>
            <div className={styles.attractionCard}>
              <img
                src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=600&q=80"
                alt="Surfing points near Aussie House homestay"
              />
              <div className={styles.attractionOverlay}>
                <h4>Surfing & Coastal Café Hubs</h4>
                <p>
                  Famous surfing breaks suitable for beginners and
                  professionals, surrounded by vibrant beachfront cafes.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* Attraction 3: Seafood */}
            <RevealItem fill>
            <div className={styles.attractionCard}>
              <img
                src={seafoodImg}
                alt="Beachfront seafood restaurants in Mahabalipuram"
              />
              <div className={styles.attractionOverlay}>
                <h4>Local Seafood Delicacies</h4>
                <p>
                  Taste fresh, locally caught catch prepared with authentic
                  coastal Indian recipes and spices.
                </p>
              </div>
            </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* 8. PHOTO GALLERY CAROUSEL — cinematic showcase */}
      <section className={`section-padding ${styles.carouselSection}`}>
        <div className="container">
          <Reveal className={styles.carouselHeader}>
            <span className={styles.carouselEyebrow}>Step Inside</span>
            <h2 className="center">Our Resort Gallery</h2>
            <p>
              Hand-painted Outback murals, an indoor pool and rooms styled
              with a little Aussie character, all a short walk from the beach.
            </p>
          </Reveal>

          <Reveal preset="scaleIn">
            <div
              className={styles.carouselStage}
              role="region"
              aria-roledescription="carousel"
              aria-label="Resort photo gallery"
              tabIndex={0}
              onKeyDown={handleStageKeyDown}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Slides: only the current slide and its neighbours are mounted */}
              <div className={styles.carouselTrack}>
                {CAROUSEL_IMAGES.map((img, idx) => {
                  const isActive = idx === currentSlide;
                  if (slideDistance(idx, currentSlide, totalSlides) > 1) return null;
                  return (
                    <motion.div
                      key={img.slug}
                      className={`${styles.carouselSlide} ${
                        isActive ? styles.slideActive : ""
                      }`}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 1, ease: EASE_OUT }}
                      aria-hidden={!isActive}
                    >
                      {img.portrait && (
                        <img
                          className={styles.slideBackdrop}
                          src={img.thumb}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                        />
                      )}
                      <motion.img
                        className={img.portrait ? styles.slideContain : styles.slideCover}
                        src={img.src}
                        alt={`${img.title}: ${img.caption}`}
                        draggable={false}
                        initial={false}
                        animate={{ scale: isActive ? 1 : 1.06 }}
                        transition={{
                          duration: isActive ? 6 : 1,
                          ease: "easeOut",
                        }}
                      />
                    </motion.div>
                  );
                })}
              </div>

              <div className={styles.stageShade} aria-hidden="true" />

              {/* Top bar: counter + play/pause */}
              <div className={styles.stageTopBar}>
                <div className={styles.carouselCounter} aria-live="polite">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={currentSlide}
                      className={styles.counterCurrent}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                    >
                      {String(currentSlide + 1).padStart(2, "0")}
                    </motion.span>
                  </AnimatePresence>
                  <span className={styles.counterTotal}>
                    / {String(totalSlides).padStart(2, "0")}
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.playToggle}
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
              </div>

              {/* Caption + controls */}
              <div className={styles.stageBottom}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeImage.slug}
                    className={styles.slideCaption}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT, delay: 0.15 } }}
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                  >
                    <span className={styles.slideCategory}>{activeImage.category}</span>
                    <h3>{activeImage.title}</h3>
                    <p>{activeImage.caption}</p>
                  </motion.div>
                </AnimatePresence>

                <div className={styles.stageNav}>
                  <button
                    type="button"
                    className={styles.carouselBtn}
                    onClick={prevSlide}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className={styles.carouselBtn}
                    onClick={nextSlide}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>

              {/* Autoplay progress — its animation end advances the slide */}
              <div className={styles.progressTrack} aria-hidden="true">
                <div
                  key={currentSlide}
                  className={styles.progressBar}
                  style={{
                    animationDuration: `${AUTOPLAY_MS}ms`,
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                  onAnimationEnd={nextSlide}
                />
              </div>
            </div>
          </Reveal>

          {/* Thumbnail filmstrip */}
          <div className={styles.filmstrip} ref={filmstripRef}>
            {CAROUSEL_IMAGES.map((img, idx) => (
              <button
                key={img.slug}
                type="button"
                className={`${styles.thumb} ${
                  idx === currentSlide ? styles.thumbActive : ""
                }`}
                onClick={() => goToSlide(idx)}
                aria-label={`Show photo ${idx + 1}: ${img.title}`}
                aria-current={idx === currentSlide}
              >
                <img src={img.thumb} alt="" loading="lazy" decoding="async" draggable={false} />
              </button>
            ))}
          </div>

          {/* Gallery CTA */}
          <Reveal className={styles.galleryCta}>
            <Link to="/gallery" className="btn btn-primary">
              <Compass size={18} />
              View Full Gallery
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
