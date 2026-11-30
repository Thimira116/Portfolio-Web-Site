import React, { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";
import Aquinas1Img from "./assets/Aquinas 1.webp";
import Aquinas2Img from "./assets/Aquinas 2.webp";
import Aquinas3Img from "./assets/Aquinas 3.webp";
import Innovision1Img from "./assets/Innovision 1.webp";
import Innovision2Img from "./assets/Innovision 2.webp";
import Innovision3Img from "./assets/Innovision 3.webp";

const achievements = [
  {
    title: "Diploma in English Language and Literature",
    category: "Award · Certification · Milestone",
    description:
      "Successfully completed a Diploma in English Language & Literature at Aquinas College of Higher Studies, enhancing my English communication, language proficiency, and confidence in professional and academic environments.",
    issuer: "Aquinas College of Higher Studies",
    date: "2026",
    images: [
      {
        src: Aquinas1Img,
        alt: "Aquinas College diploma certificate, image 1 of 3",
      },
      {
        src: Aquinas2Img,
        alt: "Aquinas College diploma certificate, image 2 of 3",
      },
      {
        src: Aquinas3Img,
        alt: "Aquinas College diploma certificate, image 3 of 3",
      },
    ],
  },
  {
    title: "1st Place Winner – Innovision Competition",
    category: "Award · Certification · Milestone",
    description:
      "Achieved 1st place in the Web-Based System category at the Innovision Competition with my SLTB Bus Schedule & Route Management System. The project was evaluated by the CEO of Rightmo Web Solution, recognizing its innovation, practicality, and real-world potential.",
    issuer: "Department of Information Technology, Advance Technological Institute - Galle",
    date: "2026",
    images: [
      {
        src: Innovision1Img,
        alt: "Innovision competition award, image 1 of 3",
      },
      {
        src: Innovision2Img,
        alt: "Innovision competition award, image 2 of 3",
      },
      {
        src: Innovision3Img,
        alt: "Innovision competition award, image 3 of 3",
      },
    ],
  },
];

function AchievementCard({ achievement, index }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeImage = achievement.images[activeImageIndex];

  const showPreviousImage = () => {
    setActiveImageIndex((currentIndex) =>
      (currentIndex - 1 + achievement.images.length) % achievement.images.length
    );
  };

  const showNextImage = () => {
    setActiveImageIndex((currentIndex) =>
      (currentIndex + 1) % achievement.images.length
    );
  };

  return (
    <motion.article
      className="project-card achievement-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.55 }}
    >
      <div className="achievement-image-wrapper">
        <img
          src={activeImage.src}
          alt={activeImage.alt}
          className="achievement-image"
        />
        {achievement.images.length > 1 && (
          <div className="achievement-slider-controls">
            <button
              type="button"
              className="achievement-slider-arrow"
              onClick={showPreviousImage}
              aria-label={`Show previous image for ${achievement.title}`}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <div
              className="achievement-slider-pagination"
              aria-label={`Choose image for ${achievement.title}`}
            >
              {achievement.images.map((image, imageIndex) => (
                <button
                  type="button"
                  className={`achievement-slider-dot${imageIndex === activeImageIndex ? " is-active" : ""}`}
                  key={image.src}
                  onClick={() => setActiveImageIndex(imageIndex)}
                  aria-label={`Show image ${imageIndex + 1} of ${achievement.images.length} for ${achievement.title}`}
                  aria-pressed={imageIndex === activeImageIndex}
                />
              ))}
            </div>
            <button
              type="button"
              className="achievement-slider-arrow"
              onClick={showNextImage}
              aria-label={`Show next image for ${achievement.title}`}
            >
              <span aria-hidden="true">›</span>
            </button>
            <span className="achievement-slider-count" aria-live="polite">
              {activeImageIndex + 1} / {achievement.images.length}
            </span>
          </div>
        )}
      </div>
      <div className="achievement-card-content">
        <span className="achievement-index">
          Achievement {String(index + 1).padStart(2, "0")}
        </span>
        <span className="achievement-category">{achievement.category}</span>
        <h2 className="project-card-title">{achievement.title}</h2>
        <p className="project-card-desc">{achievement.description}</p>
        <div className="achievement-details">
          <div>
            <span>Issuer</span>
            <strong>{achievement.issuer}</strong>
          </div>
          <div>
            <span>Date</span>
            <strong>{achievement.date}</strong>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Achievements() {
  return (
    <main className="projects-page achievements-page">
      <div className="projects-header">
        <div className="projects-heading">
          <p className="section-label">Recognition</p>
          <h1 className="projects-title">Achievements</h1>
        </div>
        <div className="projects-count" aria-label={`${achievements.length} achievements shown`}>
          <span>{String(achievements.length).padStart(2, "0")}</span>
          <small>Achievements</small>
        </div>
      </div>

      <section className="achievements-container" aria-label="Achievements">
        {achievements.map((achievement, index) => (
          <AchievementCard
            achievement={achievement}
            index={index}
            key={achievement.title}
          />
        ))}
      </section>
    </main>
  );
}

export default Achievements;
