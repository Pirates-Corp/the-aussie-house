import React, { useState, useEffect } from "react";
import { Link, useLocation } from "@remix-run/react";
import styles from "./Layout.module.scss";
import logoImg from "../../assets/imgs/Logo.png";
import * as Lucide from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { AnimatePresence, motion, type Variants } from "motion/react";
import {
  EASE_OUT,
  MotionProvider,
  RevealGroup,
  RevealItem,
  ScrollProgress,
} from "../Motion/Motion";
const { MapPin, Phone } = Lucide;

const drawerVariants: Variants = {
  closed: {
    x: "calc(100% + 24px)",
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
    transitionEnd: { visibility: "hidden" },
  },
  open: {
    x: 0,
    visibility: "visible",
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 34,
      staggerChildren: 0.06,
      delayChildren: 0.12,
    },
  },
};

const drawerLinkVariants: Variants = {
  closed: { opacity: 0, x: 24, transition: { duration: 0.15 } },
  open: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Track scrolling to apply stickiness with glassmorphic styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <MotionProvider>
    <ScrollProgress />
    <div className={styles.layoutWrapper}>
      {/* HEADER SECTION (STICKY + GLASSMORPHISM) */}
      <header
        className={`${styles.header} ${
          isScrolled ? styles.scrolled : ""
        } glass-panel`}
      >
        <div className="container">
          <div className={styles.navContainer}>
            {/* BRAND LOGO */}
            <Link to="/" className={styles.logo}>
              <img
                src={logoImg}
                alt="The Aussie House logo"
                className={styles.logoImg}
              />{" "}
              The Aussie House
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className={styles.desktopNav}>
              <ul>
                <li>
                  <Link
                    to="/"
                    className={location.pathname === "/" ? styles.active : ""}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className={
                      location.pathname === "/about" ? styles.active : ""
                    }
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className={
                      location.pathname === "/contact" ? styles.active : ""
                    }
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    className={
                      location.pathname === "/gallery" ? styles.active : ""
                    }
                  >
                    Gallery
                  </Link>
                </li>
              </ul>
            </nav>

            {/* HEADER CTA BUTTON */}
            <div className={styles.headerCta}>
              <a
                href="https://www.makemytrip.com/hotels/hotel-details/?hotelId=202605182044522572&checkin=date_1&checkout=date_2&country=IN&city=CTXMB&roomStayQualifier=2e0e&openDetail=true&currency=ENG&region=IN&checkAvailability=true&locusId=CTXMB&locusType=city&homestay=true&zcp=33d9c7d80da8"
                className="btn btn-primary btn-sm"
                target="_blank"
                rel="noreferrer"
              >
                Book Stay
              </a>
            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              className={`${styles.mobileMenuToggle} ${
                isMobileMenuOpen ? styles.isOpen : ""
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE PANEL */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-scrim"
            className={styles.mobileScrim}
            onClick={() => setIsMobileMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.div
        className={styles.mobilePanel}
        variants={drawerVariants}
        initial={false}
        animate={isMobileMenuOpen ? "open" : "closed"}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className={styles.mobileNav}>
          <ul>
            <motion.li variants={drawerLinkVariants}>
              <Link to="/">Home</Link>
            </motion.li>
            <motion.li variants={drawerLinkVariants}>
              <Link to="/about">About Us</Link>
            </motion.li>
            <motion.li variants={drawerLinkVariants}>
              <Link to="/contact">Contact Us</Link>
            </motion.li>
            <motion.li variants={drawerLinkVariants}>
              <Link to="/gallery">Gallery</Link>
            </motion.li>
            <motion.li
              variants={drawerLinkVariants}
              className={styles.mobilePanelCta}
            >
              <a
                href="https://www.makemytrip.com/hotels/hotel-details/?hotelId=202605182044522572&checkin=date_1&checkout=date_2&country=IN&city=CTXMB&roomStayQualifier=2e0e&openDetail=true&currency=ENG&region=IN&checkAvailability=true&locusId=CTXMB&locusType=city&homestay=true&zcp=33d9c7d80da8"
                className="btn btn-primary w-full text-center"
                onClick={() => setIsMobileMenuOpen(false)}
                target="_blank"
                rel="noreferrer"
              >
                Book Now
              </a>
            </motion.li>
          </ul>
        </nav>
      </motion.div>

      {/* MAIN VIEW CONTENT */}
      <main className={styles.mainContent}>{children}</main>

      {/* FOOTER SECTION */}
      <footer className={styles.footer}>
        <div className="container">
          <RevealGroup className={styles.footerGrid} stagger={0.1}>
            {/* COL 1: Resort Story */}
            <RevealItem className={styles.footerCol}>
              <div className={styles.footerLogo}>
                <img
                  src={logoImg}
                  alt="The Aussie House logo"
                  className={styles.FTlogoImg}
                />
              </div>
              <p className={styles.footerDesc}>
                Experience a refined Australian-themed luxury beachside homestay
                in Mahabalipuram. Enjoy pristine beach views, warm service, and
                local heritage sights in comfort.
              </p>

              <div className={styles.socialLinks}>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/the.aussie.house?igsh=czdranl6eTRxMWFv"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className={styles.socialIcon}
                >
                  <FaInstagram size={20} />
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1LqAd4F7L4/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className={styles.socialIcon}
                >
                  <FaFacebookF size={20} />
                </a>

                {/* Call */}
                <a
                  href="tel:+919843927123"
                  aria-label="Call"
                  className={styles.socialIcon}
                >
                  <Phone size={20} />
                </a>
              </div>
            </RevealItem>

            {/* COL 2: Quick Links */}
            <RevealItem className={styles.footerCol}>
              <h3>Quick Links</h3>
              <ul className={styles.footerLinks}>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
                <li>
                  <Link to="/gallery">Gallery</Link>
                </li>
                <li>
                  <a href="#booking-section">Book Room</a>
                </li>
              </ul>
            </RevealItem>

            {/* COL 3: Address & Phone */}
            <RevealItem className={styles.footerCol}>
              <h3>Contact Details</h3>
              <p className={styles.footerContactInfo}>
                <MapPin size={16} /> <strong>Address:</strong>
                <br />
                No 1, Mayana Salai,
                <br />
                Mahabalipuram, Tamil Nadu - 603104
              </p>
              <p className={styles.footerContactInfo}>
                <Phone size={16} /> <strong>Direct Bookings:</strong>
                <br />
                <a href="tel:+919843927123">+91 98439 27123</a>
              </p>
            </RevealItem>

            {/* COL 4: OTA Integrations */}
            <RevealItem className={styles.footerCol}>
              <h3>OTA Bookings</h3>
              <div className={styles.otaBadgeGrid}>
                <a
                  href="https://www.agoda.com/the-aussie-house/hotel/mamallapuram-in.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.otaBadge}
                  aria-label="Book on Agoda (opens in a new tab)"
                >
                  <img src="/assets/imgs/ota/agoda.svg" alt="Agoda" width={84} height={43} loading="lazy" />
                </a>
                <a
                  href="https://www.makemytrip.com/hotels/the_aussie_house-details-mahabalipuram.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.otaBadge}
                  aria-label="Book on MakeMyTrip (opens in a new tab)"
                >
                  <img src="/assets/imgs/ota/makemytrip.svg" alt="MakeMyTrip" width={135} height={43} loading="lazy" />
                </a>
              </div>
            </RevealItem>
          </RevealGroup>

          {/* FOOTER LOCATION MAP */}
          <motion.div
            className={styles.footerMapSection}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <div className={styles.footerMapHeader}>
              <MapPin size={18} />
              <span>Find Us In Mahabalipuram</span>
            </div>

            <div className={styles.footerMapCard}>
              <iframe
                title="The Aussie House Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.880829261792!2d80.196178!3d12.6221271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53ad96e8b4449f%3A0x68eccf499fa098ee!2sThe%20Aussie%20House!5e1!3m2!1sen!2sin!4v1783758360256!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </motion.div>

          <div className={styles.footerBottom}>
            <p>
              &copy; {new Date().getFullYear()} The Aussie House. All Rights
              Reserved. Designed with Coastal Luxury.
            </p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY FLOATING CTA BAR */}
      <motion.div
        className={`${styles.mobileStickyCta} glass-panel`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 30, delay: 0.8 }}
      >
        <div className={styles.stickyCtaContainer}>
          <div className={styles.stickyCtaText}>
            <span>Luxury Aussie Beach Stay</span>
            <strong>
              <a href="tel:+919843927123" className={styles.ctaPhone}>
                Contact +91 98439 27123
              </a>
            </strong>
          </div>
          <a href="tel:+919843927123" className="btn btn-primary btn-sm">
            Call Now
          </a>
        </div>
      </motion.div>
    </div>
    </MotionProvider>
  );
}
