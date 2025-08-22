"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

/**
 * SwipeDeck
 * - Vertical drag (up/down)
 * - Smooth spring physics
 * - Stack effect: next card peeks from bottom and scales in
 * Props:
 *   items: array
 *   renderCard: (item) => ReactNode
 */
export default function SwipeDeck({ items = [], renderCard }) {
  const [index, setIndex] = useState(0);

  // motion for the active (top) card
  const y = useMotionValue(0);

  // reveal the next/prev card underneath as you drag
  // next card sits slightly lower & smaller; as you drag up, it rises and scales to 1
  const nextTranslate = useTransform(y, [-300, 0, 300], [0, 24, 24]); // visual offset for underneath card
  const nextScale     = useTransform(y, [-300, 0, 300], [1, 0.96, 0.96]);
  const nextOpacity   = useTransform(y, [-300, 0, 300], [1, 0.75, 0.75]);

  // for previous card (when dragging down, show previous from top)
  const prevTranslate = useTransform(y, [-300, 0, 300], [24, 24, 0]);
  const prevScale     = useTransform(y, [-300, 0, 300], [0.96, 0.96, 1]);
  const prevOpacity   = useTransform(y, [-300, 0, 300], [0.75, 0.75, 1]);

  // thresholds
  const DIST = 80;        // minimal distance
  const VEL  = 900;       // minimal velocity px/s

  // ensure y resets when index changes
  useEffect(() => { y.set(0); }, [index]); // eslint-disable-line

  const goNext = () => setIndex((i) => Math.min(i + 1, items.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, 0));

  // bind drag handlers to the main card
  const bind = {
    drag: "y",
    dragConstraints: { top: 0, bottom: 0 },
    dragElastic: 0.25,
    style: { y },
    onDragEnd: (_, info) => {
      const vy = info.velocity.y;   // px/s
      const dy = info.offset.y;     // px

      // swipe up -> next
      if ((dy < -DIST || vy < -VEL) && index < items.length - 1) {
        // animate card out smoothly upwards
        animate(y, -window.innerHeight * 0.9, {
          type: "spring",
          stiffness: 180,
          damping: 24,
          onComplete: goNext,
        });
        return;
      }
      // swipe down -> previous
      if ((dy > DIST || vy > VEL) && index > 0) {
        animate(y, window.innerHeight * 0.9, {
          type: "spring",
          stiffness: 180,
          damping: 24,
          onComplete: goPrev,
        });
        return;
      }
      // not enough → snap back
      animate(y, 0, { type: "spring", stiffness: 220, damping: 26 });
    },
    transition: { type: "spring", stiffness: 160, damping: 20 },
  };

  // pick current, next and prev
  const current = items[index];
  const next = items[index + 1];
  const prev = items[index - 1];

  // render stack (prev under current under next OR next under current)
  return (
    <div className="deck">
      {/* Previous preview (when pulling down) */}
      {prev && (
        <motion.div
          aria-hidden
          className="card"
          style={{
            y: prevTranslate,
            scale: prevScale,
            opacity: prevOpacity,
            pointerEvents: "none",
          }}
        >
          {renderCard(prev)}
        </motion.div>
      )}

      {/* Next preview (default under current) */}
      {next && (
        <motion.div
          aria-hidden
          className="card"
          style={{
            y: nextTranslate,
            scale: nextScale,
            opacity: nextOpacity,
            pointerEvents: "none",
          }}
        >
          {renderCard(next)}
        </motion.div>
      )}

      {/* Active draggable card */}
      {current && (
        <motion.div className="card" {...bind}>
          {renderCard(current)}
        </motion.div>
      )}
    </div>
  );
}
