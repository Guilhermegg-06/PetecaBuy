"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function BrandLogo({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="intro-brand-logo" aria-label="PetecaBuy">
      <motion.div
        className="intro-brand-logo__symbol"
        initial={
          reducedMotion
            ? false
            : { opacity: 0, scale: 0.92, filter: "blur(8px)" }
        }
        animate={
          reducedMotion
            ? { opacity: 1 }
            : {
                opacity: [0, 1, 1, 0],
                scale: [0.92, 1, 1, 1],
                filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(0px)"],
              }
        }
        transition={
          reducedMotion
            ? { duration: 0.01 }
            : { duration: 1.15, times: [0, 0.42, 0.64, 1], delay: 0.16 }
        }
      >
        <Image
          src="/assets/logo/petecabuy-icon.png"
          width={150}
          height={150}
          priority
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      <motion.div
        className="intro-brand-logo__wordmark"
        initial={
          reducedMotion
            ? false
            : { opacity: 0, x: -28, filter: "blur(5px)" }
        }
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        transition={{
          duration: reducedMotion ? 0.01 : 0.74,
          delay: reducedMotion ? 0 : 0.58,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image
          src="/assets/logo/petecabuy-wordmark.png"
          fill
          priority
          sizes="(max-width: 720px) 92vw, 760px"
          alt="PetecaBuy"
        />
      </motion.div>
    </div>
  );
}
