import React from "react";
import type { MetaFunction } from "@remix-run/node";
import Layout from "../components/Layout/Layout";
import styles from "./about.module.scss";
import * as Lucide from "lucide-react";
import { motion } from "motion/react";
import {
  Reveal,
  RevealGroup,
  RevealItem,
  fadeUp,
} from "../components/Motion/Motion";
const { Heart, Users, Compass } = Lucide;

export const meta: MetaFunction = () => {
  return [
    { title: "About Us | The Aussie House Mahabalipuram" },
    { name: "description", content: "Discover the story of The Aussie House Mahabalipuram. Meet our founder Gokul and discover our unique fusion of Australian beach lifestyle & local Indian heritage." },
  ];
};

export default function About() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className={styles.aboutHero}>
        <RevealGroup className="container" onMount stagger={0.15} delay={0.1}>
          <motion.h1 variants={fadeUp}>About The Aussie House</motion.h1>
          <motion.p variants={fadeUp}>Where relaxed Australian beach lifestyle meets authentic coastal Indian hospitality.</motion.p>
        </RevealGroup>
      </section>

      {/* OUR STORY SECTION */}
      <section className={`section-padding ${styles.storySection}`}>
        <div className="container">
          <div className="grid-2">
            <Reveal preset="left" className={styles.storyContent}>
              <span>🇦🇺 Fusion Hospitality</span>
              <h2>Our Story</h2>
              <p className={styles.leadParagraph}>
                The Aussie House Mahabalipuram represents a unique fusion of
                Australian hospitality warmth and coastal Indian charm.
              </p>
              <p>
                Inspired by the relaxed lifestyle of Australia's iconic
                beachside culture, we've created a sanctuary where comfort meets
                elegance. Nestled in the heart of Mahabalipuram, a world-famous
                UNESCO heritage destination known for its rock-cut temples and
                golden beaches, our property serves as the perfect base for your
                coastal holiday.
              </p>
              <p>
                We provide a peaceful stay away from crowded hotel environments,
                giving travelers an authentic, personalized experience. From
                heritage sightseeing tours to active beachside relaxation and
                surfing, we welcome you to unwinding in premium yet affordable
                style.
              </p>
            </Reveal>
            <Reveal preset="right" delay={0.1} className={styles.storyImageWrapper}>
              <img
                src="/assets/imgs/gallery/featured/exterior-front-signage.webp"
                alt="Front of The Aussie House Mahabalipuram, with the Rooms & Swimming Pool sign and balconies"
                style={{ objectPosition: "center 68%" }}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* MEET THE FOUNDER FEATURE */}
      <section className={`section-padding ${styles.founderDetailSection}`}>
        <div className="container">
          <Reveal className={styles.founderDetailCard}>
            <div className={styles.founderGrid}>
              <Reveal preset="scaleIn" delay={0.15} className={styles.founderImageCol}>
                <img 
                  src="/assets/imgs/founder/gokul.webp" 
                  alt="Gokul, Founder of The Aussie House" 
                  className={styles.founderDetailImg}
                />
                <h3 className={styles.founderName}>Gokul</h3>
                <span className={styles.founderRole}>Founder & Visionary</span>
              </Reveal>
              
              <Reveal preset="right" delay={0.25} className={styles.founderBio}>
                <span>✈️ Traveller, Banker & Hospitality Enthusiast</span>
                <h3>The Vision Behind The Aussie House</h3>
                <p>
                  Mr Gokul is a charming person and the rationale behind this whole concept. He was born and raised in this
                  beautiful, historic coastal tourist town. A frequent traveller who has flown to various countries, he got the
                  idea for The Aussie House from his own travel experiences.
                </p>
                <p>
                  This place was once abandoned, infertile ground. Nevertheless, his vision was to transform it from a wasteland
                  into a beautiful, serene place, and that is how this Australian-themed boutique hotel was built. Today, people
                  passing by the hotel stop to take a picture.
                </p>
                <p>
                  Whilst he is a banking professional, he is also keen on hospitality. His vision was to build budget-friendly
                  accommodation while providing a high standard of service with the Aussie spirit. This beautiful hotel certainly
                  adds value to the town, alongside its historical monuments and statues.
                </p>
                <div className={styles.signature}>
                  Gokul
                  <span>Founder, The Aussie House Resort</span>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PERFECT FOR EVERY OCCASION (6 CARD GRID) */}
      <section
        className="section-padding"
        style={{ backgroundColor: "var(--color-light)" }}
      >
        <div className="container">
          <Reveal className={styles.occasionsHeader}>
            <h2 className="center">Perfect For Every Occasion</h2>
            <p>
              Whether you are here to explore ancient monuments, catch ocean
              waves, or work in peace, we tailor our homestay experience to your
              custom lifestyle needs.
            </p>
          </Reveal>

          <RevealGroup className={styles.occasionsGrid}>
            {/* 1. Romantic Getaway */}
            <RevealItem fill>
            <div className={styles.occasionCard}>
              <div className={styles.occasionImage}>
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80"
                  alt="Romantic Getaway Aussie House"
                />
                <div className={styles.occasionIconBg}>
                  <Heart size={24} />
                </div>
              </div>
              <div className={styles.occasionContent}>
                <h3>Romantic Getaways</h3>
                <p>
                  Celebrate your love with private beach moments, sunset views
                  from our terrace, and intimate dining experiences near scenic
                  coastlines.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* 2. Family Vacation */}
            <RevealItem fill>
            <div className={styles.occasionCard}>
              <div className={styles.occasionImage}>
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80"
                  alt="Family Vacation Aussie House"
                />
                <div className={styles.occasionIconBg}>
                  <Users size={24} />
                </div>
              </div>
              <div className={styles.occasionContent}>
                <h3>Family Vacations</h3>
                <p>
                  Create lasting memories with spacious accommodations, safe
                  family-friendly beaches, and easy access to local historical
                  monuments.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* 3. Solo Traveler */}
            <RevealItem fill>
            <div className={styles.occasionCard}>
              <div className={styles.occasionImage}>
                <img
                  src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=500&q=80"
                  alt="Solo Traveler Aussie House"
                />
                <div className={styles.occasionIconBg}>
                  <Compass size={24} />
                </div>
              </div>
              <div className={styles.occasionContent}>
                <h3>Solo Travelers</h3>
                <p>
                  Enjoy peaceful solitude with safe, welcoming rooms,
                  personalized host tips, and a warm community perfect for
                  relaxation.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* 4. Digital Nomad */}
            <RevealItem fill>
            <div className={styles.occasionCard}>
              <div className={styles.occasionImage}>
                <img
                  src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80"
                  alt="Digital Nomad Aussie House"
                />
                <div className={styles.occasionIconBg}>💻</div>
              </div>
              <div className={styles.occasionContent}>
                <h3>Digital Nomads</h3>
                <p>
                  Work-friendly rooms equipped with high-speed fiber WiFi,
                  comfortable desk spaces, and inspiring beach settings for
                  remote work.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* 5. Heritage Seeker */}
            <RevealItem fill>
            <div className={styles.occasionCard}>
              <div className={styles.occasionImage}>
                <img
                  src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=500&q=80"
                  alt="Heritage Seeker Aussie House"
                />
                <div className={styles.occasionIconBg}>🏛️</div>
              </div>
              <div className={styles.occasionContent}>
                <h3>Heritage Seekers</h3>
                <p>
                  Explore UNESCO temples, rock architecture, and local cultural
                  landmarks with expert guidance and tips from our founder.
                </p>
              </div>
            </div>
            </RevealItem>

            {/* 6. Beach Holiday */}
            <RevealItem fill>
            <div className={styles.occasionCard}>
              <div className={styles.occasionImage}>
                <img
                  src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=500&q=80"
                  alt="Beach Holiday Aussie House"
                />
                <div className={styles.occasionIconBg}>🏄‍♂️</div>
              </div>
              <div className={styles.occasionContent}>
                <h3>Beach Holidays</h3>
                <p>
                  Immerse yourself in coastal bliss with quick proximity to
                  surfing cafes, active water sports, seaside strolls, and
                  sunsets.
                </p>
              </div>
            </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* BOOK STAY CTA SECTION */}
      <section className={`section-padding ${styles.aboutCta}`}>
        <Reveal preset="scaleIn" className="container">
          <h2>Reserve Your Room Today</h2>
          <p>
            Experience a peaceful beach stay with comfortable rooms, friendly
            Aussie-themed hospitality, and easy access to the Mahabalipuram
            shores.
          </p>
          <a href="/#booking-section" className="btn btn-outline-white">
            View Booking Channels
          </a>
        </Reveal>
      </section>
    </Layout>
  );
}
