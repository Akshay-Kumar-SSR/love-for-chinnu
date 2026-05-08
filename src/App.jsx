// src/App.jsx

import "./App.css";
import { motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { useState, useEffect } from "react";

// ❤️ IMPORT YOUR PHOTOS
import photo1 from "./assets/photos/photo1.jpg";
import photo2 from "./assets/photos/photo2.jpg";
import photo3 from "./assets/photos/photo3.jpg";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showLetter, setShowLetter] = useState(false);
  const [slide, setSlide] = useState(0);

  // ❤️ YOUR REAL PHOTOS
  const photos = [photo1, photo2, photo3];

  // INTRO TIMER
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // SLIDESHOW
  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % photos.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [photos.length]);

  // HEART CURSOR EFFECT
  useEffect(() => {
    const createHeart = (e) => {
      const heart = document.createElement("div");

      heart.className = "cursor-heart";
      heart.style.left = e.pageX + "px";
      heart.style.top = e.pageY + "px";

      heart.innerHTML = "❤️";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 1000);
    };

    window.addEventListener("mousemove", createHeart);

    return () => {
      window.removeEventListener("mousemove", createHeart);
    };
  }, []);

  // INTRO SCREEN
  if (showIntro) {
    return (
      <div className="intro">
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
        >
          Our Love Story ❤️
        </motion.h1>
      </div>
    );
  }

  return (
    <div className="app">
      {/* STARS BACKGROUND */}
      <div className="stars"></div>

      {/* FLOATING HEARTS */}
      <div className="hearts">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="heart"
            initial={{
              y: "100vh",
              x: Math.random() * 1000,
            }}
            animate={{
              y: "-100vh",
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="content">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Happy 3rd Month Anniversary ❤️
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          To My Chinnu 💖
        </motion.h2>

        <motion.p
          className="paragraph"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Every moment with you became my favorite memory.
          <br />
          <br />
          You are my peace,
          my happiness,
          and my forever.
          <br />
          <br />
          Thank you for loving me,
          understanding me,
          caring for me,
          and staying beside me.
        </motion.p>

        {/* SLIDESHOW */}
        <motion.div
          className="slideshow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <img src={photos[slide]} alt="love" />
        </motion.div>

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="loveButton"
          onClick={() => setShowLetter(true)}
        >
          <Heart fill="white" />
          Open Love Letter
        </motion.button>
      </div>

      {/* LOVE LETTER POPUP */}
      {showLetter && (
        <div className="popup">
          <motion.div
            className="popupContent"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            {/* CLOSE BUTTON */}
            <button
              className="closeBtn"
              onClick={() => setShowLetter(false)}
            >
              <X />
            </button>

            <h2>My Love 💌</h2>

            <p>
              These 3 months with you became the most beautiful
              part of my life.
              <br />
              <br />
              Thank you for loving me,
              understanding me,
              caring for me,
              and staying beside me.
              <br />
              <br />
              I promise to protect your heart,
              stay loyal to you,
              care for you,
              and love you more every single day.
              <br />
              <br />
              No matter what happens,
              my heart will always choose you.
              <br />
              <br />
              Forever Yours,
              <br />
              Akshay ❤️
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default App;