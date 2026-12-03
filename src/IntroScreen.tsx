
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Database,
  Braces,
  Atom,
  Layers3,
} from "lucide-react";

import profilePhoto from "./assets/profile-photo.jpeg";
import "./IntroScreen.css";

interface IntroScreenProps {
  onComplete: () => void;
}

const technologies = [
  {
    name: ".NET",
    icon: Code2,
    className: "tech-dotnet",
    delay: 0,
    x: -12,
    y: -15,
  },
  {
    name: "C#",
    icon: Braces,
    className: "tech-csharp",
    delay: 0.2,
    x: 10,
    y: 14,
  },
  {
    name: "SQL",
    icon: Database,
    className: "tech-sql",
    delay: 0.4,
    x: -10,
    y: 12,
  },
  {
    name: "React",
    icon: Atom,
    className: "tech-react",
    delay: 0.6,
    x: 12,
    y: -12,
  },
  {
    name: "MVC",
    icon: Layers3,
    className: "tech-mvc",
    delay: 0.8,
    x: -8,
    y: 10,
  },
];

function IntroScreen({ onComplete }: IntroScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 1000);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="intro-screen"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.65 }}
      >
        {/* Background effects */}
        <div className="intro-glow intro-glow-one" />
        <div className="intro-glow intro-glow-two" />
        <div className="intro-grid" />

        <div className="intro-content">

          {/* Welcome text */}
          <motion.div
            className="intro-welcome"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="welcome-line" />
            <span>WELCOME TO MY DIGITAL SPACE</span>
            <span className="welcome-line" />
          </motion.div>

          {/* Profile photo with floating technologies */}
          <div className="intro-photo-area">

            {/* Floating technology cards */}
            {technologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  key={tech.name}
                  className={`floating-tech ${tech.className}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, tech.y, 0],
                    x: [0, tech.x, 0],
                  }}
                  transition={{
                    opacity: { delay: tech.delay, duration: 0.5 },
                    scale: { delay: tech.delay, duration: 0.5 },
                    x: {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: tech.delay,
                    },
                    y: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: tech.delay,
                    },
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                  <span>{tech.name}</span>
                </motion.div>
              );
            })}

            {/* Profile image */}
            <motion.div
              className="intro-photo-ring"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={profilePhoto}
                alt="Ashwini D. Hongekar"
                className="intro-photo"
              />
            </motion.div>

            <span className="intro-spark spark-one">✦</span>
            <span className="intro-spark spark-two">✧</span>
          </div>

          {/* Name and role */}
          <motion.div
            className="intro-heading"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            <p className="intro-hello">HELLO, I'M</p>

            <h1 className="intro-name">
              ASHWINI <span>D.</span> HONGEKAR
            </h1>

            <h2 className="intro-role">
              .NET FULL STACK DEVELOPER
            </h2>
          </motion.div>

          {/* Technology tags */}
          <motion.div
            className="intro-tech"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <span>ASP.NET MVC</span>
            <i />
            <span>C#</span>
            <i />
            <span>SQL SERVER</span>
            <i />
            <span>ASP.NET CORE</span>
          </motion.div>

          {/* Loading section */}
          <motion.div
            className="intro-loading-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="intro-loading-text">
              <span>INITIALIZING PORTFOLIO</span>
              <span className="intro-loading-status">
                PLEASE WAIT...
              </span>
            </div>

            <div className="intro-progress">
              <motion.div
                className="intro-progress-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 3, ease: "linear" }}
              />
            </div>

            <p className="intro-footer">
              <span className="intro-footer-dot" />
              DESIGN <span>•</span> DEVELOP <span>•</span> DEPLOY
            </p>
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default IntroScreen;
