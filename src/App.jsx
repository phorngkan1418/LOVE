import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { sendAnswerToTelegram } from "./telegram";

const YOUR_NAME = "KANFORLIDA";
const HER_NAME = "LIDA";

function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 4,
        duration: 5 + Math.random() * 6,
        size: 14 + Math.random() * 24,
      })),
    []
  );

  return (
    <div className="floating-area">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            bottom: -40,
            fontSize: heart.size,
          }}
          animate={{
            y: [0, -760],
            opacity: [0, 1, 0],
            rotate: [0, 18, -12],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}

export default function App() {
  const yesClickedRef = useRef(false);

  const [accepted, setAccepted] = useState(false);
  const [yesLocked, setYesLocked] = useState(false);
  const [sendStatus, setSendStatus] = useState("");
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [runCount, setRunCount] = useState(0);

  const runAway = () => {
    const x = Math.round(Math.random() * 320 - 160);
    const y = Math.round(Math.random() * 220 - 110);

    setNoPosition({ x, y });
    setRunCount((count) => count + 1);
  };

  const sayYes = async () => {
    if (yesClickedRef.current) return;

    yesClickedRef.current = true;
    setYesLocked(true);
    setSendStatus("Sending answer to Telegram... 💌");

    try {
      await sendAnswerToTelegram({
        answer: "YES 💖",
        herName: HER_NAME,
        fromName: YOUR_NAME,
      });

      setSendStatus("Answer sent to Telegram 💖");
    } catch (error) {
      console.error(error);
      setSendStatus("She said YES 💖 but Telegram failed.");
    }

    setTimeout(() => {
      setAccepted(true);
    }, 700);
  };

  const noTexts = [
    "No 😳",
    "Catch me first 🙈",
    "Are you sure? 🥺",
    "NO  💨",
    "WHY NOT 💖",
  ];

  return (
    <div className="app">
      <FloatingHearts />

      <main className="center">
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.section
              key="question"
              className="card"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -20 }}
            >
              <motion.div
                className="heart-badge"
                animate={{
                  scale: [1, 1.08, 1],
                  rotate: [0, 3, -3, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                }}
              >
                💖
              </motion.div>

              <p className="for-text">For {HER_NAME}</p>

              <h1>Will you be my girlfriend?</h1>

              <div className="button-area">
                <button
                  className="yes-btn"
                  disabled={yesLocked}
                  onClick={sayYes}
                >
                  {yesLocked ? "Yay! Sending... 💕" : "Yes, I will 💖"}
                </button>

                <motion.button
                  className="no-btn"
                  onMouseEnter={runAway}
                  onFocus={runAway}
                  onTouchStart={(event) => {
                    event.preventDefault();
                    runAway();
                  }}
                  onClick={(event) => {
                    event.preventDefault();
                    runAway();
                  }}
                  animate={{
                    x: noPosition.x,
                    y: noPosition.y,
                    rotate: runCount % 2 ? 8 : -8,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 14,
                  }}
                >
                  {noTexts[Math.min(runCount, noTexts.length - 1)]}
                </motion.button>
              </div>

              {sendStatus && (
                <motion.p
                  className="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {sendStatus}
                </motion.p>
              )}

              {runCount > 0 && (
                <motion.p
                  className="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Hehe, the No button escaped.Please YES ,I'm waiting for you
                  💘
                </motion.p>
              )}
            </motion.section>
          ) : (
            <motion.section
              key="accepted"
              className="card success-card"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="heart-badge"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
              >
                💍
              </motion.div>

              <h1>YES! 💖</h1>

              <p className="subtitle big-subtitle">
                You just made my heart the happiest place in the world.
              </p>

              <div className="love-note">
                <Sparkles size={22} />
                <p className="subtitle big-subtitle">
                  From this moment, I promise to make you smile, care for you,
                  and keep choosing you every day.
                </p>
              </div>

              <p className="from-text">With love, {YOUR_NAME}</p>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}