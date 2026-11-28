
import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, Send } from "lucide-react";
import { sendAnswerToTelegram } from "./telegram";
import "./styles.css";

const YOUR_NAME = "Kan";
const HER_NAME = "Kun Savary";

const noTexts = [
  "No 😳",
  "Catch me first 🙈",
  "Are you sure? 🥺",
  "Too slow! 💨",
  "Think again 💗",
  "You can't catch me!",
];

function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 7 + Math.random() * 7,
        size: 12 + Math.random() * 20,
      })),
    []
  );

  return (
    <div className="floating-area" aria-hidden="true">
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            fontSize: heart.size,
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: -950,
            opacity: [0, 0.65, 0.65, 0],
            rotate: [0, 20, -15, 10],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

function HeartBadge({ success = false }) {
  return (
    <motion.div
      className="heart-badge"
      animate={{
        scale: [1, 1.07, 1],
        rotate: [0, 4, -4, 0],
      }}
      transition={{
        duration: success ? 1.5 : 2.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {success ? "💍" : "💖"}
    </motion.div>
  );
}

export default function App() {
  const yesClickedRef = useRef(false);

  const [accepted, setAccepted] = useState(false);
  const [yesLocked, setYesLocked] = useState(false);
  const [telegramSent, setTelegramSent] = useState(false);
  const [sendStatus, setSendStatus] = useState("");
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [runCount, setRunCount] = useState(0);

  const runAway = () => {
    const isMobile = window.innerWidth < 520;
    const maxX = isMobile ? 75 : 125;
    const maxY = isMobile ? 55 : 75;

    const x = Math.round(Math.random() * maxX * 2 - maxX);
    const y = Math.round(Math.random() * maxY * 2 - maxY);

    setNoPosition({ x, y });
    setRunCount((count) => count + 1);
  };

  const sayYes = async () => {
    if (yesClickedRef.current) return;

    yesClickedRef.current = true;
    setYesLocked(true);
    setSendStatus("Sending love...");

    try {
      await sendAnswerToTelegram({
        answer: "YES 💖",
        herName: HER_NAME,
        fromName: YOUR_NAME,
      });

      setTelegramSent(true);
    } catch (error) {
      console.error("", error);
      setTelegramSent(false);
    }

    setTimeout(() => {
      setAccepted(true);
    }, 800);
  };

  return (
    <div className="app">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <FloatingHearts />

      <main className="center">
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.section
              key="question"
              className="card"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -25 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <div className="top-label">
                <Sparkles size={15} />
                <span>A LITTLE SOMETHING FOR YOU</span>
                <Sparkles size={15} />
              </div>

              <HeartBadge />

              <p className="for-text">EXCLUSIVELY FOR</p>
              <h2 className="her-name">{HER_NAME}</h2>

              <div className="separator">
                <span />
                <Heart size={13} fill="currentColor" />
                <span />
              </div>

              <h1 className="main-heading">
                Will you be
                <br />
                my <em>girlfriend?</em>
              </h1>

              <p className="description">
                Some people make ordinary moments feel extraordinary.
                And somehow, you've become that special person to me.
              </p>

              <p className="question-note">
                So, there's just one question...
              </p>

              <div className="button-area">
                <motion.button
                  type="button"
                  className="yes-btn"
                  disabled={yesLocked}
                  onClick={sayYes}
                  whileHover={!yesLocked ? { scale: 1.06, y: -3 } : {}}
                  whileTap={!yesLocked ? { scale: 0.96 } : {}}
                >
                  <Heart size={17} fill="currentColor" />
                  {yesLocked ? "Sending love..." : "Yes, absolutely!"}
                </motion.button>

                <motion.button
                  type="button"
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
                    rotate: runCount % 2 === 0 ? -4 : 4,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 15,
                  }}
                >
                  {noTexts[Math.min(runCount, noTexts.length - 1)]}
                </motion.button>
              </div>

              {sendStatus && (
                <motion.p
                  className="status"
                  role="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Send size={14} />
                  {sendStatus}
                </motion.p>
              )}

              {runCount > 0 && (
                <motion.p
                  className="hint"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Hehe... the No button is a little shy. 🙈
                  <br />
                  Maybe your heart knows the answer already? 💗
                </motion.p>
              )}

              <div className="card-footer">
                Made with <Heart size={12} fill="currentColor" /> by {YOUR_NAME}
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="accepted"
              className="card success-card"
              initial={{ opacity: 0, scale: 0.88, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <div className="top-label">
                <Sparkles size={15} />
                <span>A BEAUTIFUL NEW BEGINNING</span>
                <Sparkles size={15} />
              </div>

              <HeartBadge success />

              <p className="success-kicker"> your heart knows the answer already YES!</p>

              <h1 className="success-heading">
                You just made me
                <br />
                the happiest. <em>💖</em>
              </h1>

              <div className="separator">
                <span />
                <Heart size={13} fill="currentColor" />
                <span />
              </div>

              <p className="description success-description">
                I may not have all the perfect words, but I promise
                to keep showing up with honesty, patience, laughter,
                and care — one day at a time.
              </p>

              <div className="love-note">
                <Sparkles size={20} />
                <p>
                  Here's to beautiful memories, little moments,
                  endless smiles, and a story that we get to write together.
                </p>
              </div>

              <p className="from-text">
                With all my love,
                <br />
                <strong>{YOUR_NAME}</strong>
              </p>

              <div className="telegram-note">
                {telegramSent
                  ? "💗 Your beautiful answer is sent to me."
                  : "💗 Your beautiful answer is saved here."}
              </div>

              <div className="card-footer">
                Forever grateful for this moment.
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
