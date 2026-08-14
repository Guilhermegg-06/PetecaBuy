"use client";

import { useRef, useState } from "react";
import { Headphones, Keyboard, Mouse, Pause, Play, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SHOWCASE_VIDEO_AVAILABLE } from "../data/content";
import { SectionTitle } from "./ui/SectionTitle";

export function ProductShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const reducedMotion = useReducedMotion();

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      void videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="showcase section" id="sobre">
      <div className="section-shell">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTitle
            eyebrow="Tecnologia no dia a dia"
            title="Produtos em ação"
            description="Veja como os detalhes certos transformam seu setup, sua rotina e a forma como você se conecta."
          />
        </motion.div>

        <motion.div
          className="showcase__frame"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {SHOWCASE_VIDEO_AVAILABLE ? (
            <>
              <video
                ref={videoRef}
                src="/assets/videos/showcase.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Produtos PetecaBuy em ação"
              />
              <button type="button" onClick={togglePlayback} aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}>
                {playing ? <Pause size={22} /> : <Play size={22} fill="currentColor" />}
              </button>
            </>
          ) : (
            <div className="showcase-placeholder" data-placeholder="showcase.mp4">
              <div className="showcase-placeholder__icons" aria-hidden="true">
                <Headphones />
                <Keyboard />
                <Mouse />
                <Zap />
              </div>
              <span className="showcase-placeholder__play"><Play size={26} fill="currentColor" /></span>
              <p>Showcase PetecaBuy</p>
              <small>Vídeo em preparação</small>
            </div>
          )}
          <span className="showcase__overlay" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
