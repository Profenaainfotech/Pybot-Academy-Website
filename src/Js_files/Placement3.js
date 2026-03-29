import React, { useEffect, useRef, useState } from "react";
import "../Css_files/Placement3.css";

const stats = [
  { value: 5000, label: "Students Placed", suffix: "+" },
  { value: 50, label: "Courses Offered", suffix: "+" },
  { value: 60, label: "Hiring Partners", suffix: "+" },
  { value: 15, label: "Years of Excellence", suffix: "+" },
];

const Placement3 = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const [start, setStart] = useState(false);

  // Detect scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (!start) return;

    stats.forEach((stat, index) => {
      let startValue = 0;
      const duration = 2000;
      const increment = stat.value / (duration / 20);

      const counter = setInterval(() => {
        startValue += increment;

        setCounts((prev) => {
          const updated = [...prev];
          updated[index] =
            startValue >= stat.value ? stat.value : Math.floor(startValue);
          return updated;
        });

        if (startValue >= stat.value) {
          clearInterval(counter);
        }
      }, 20);
    });
  }, [start]);

  return (
    <section className="placement3-section" ref={sectionRef}>
      <h2 className="placement3-heading">🚀 Our Achievements</h2>

      <p className="placement3-subtext">
        We take pride in delivering quality education and successful career outcomes.
      </p>

      <div className="stats-container">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h3>
              {counts[index]}
              {stat.suffix}
            </h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Placement3;