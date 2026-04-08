import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">

      {/* 🔥 HERO SECTION */}
      <section className="hero text-center">
        <h1>From Theory to Practice: Become Job Ready</h1>
        <p>
          CodeToCarrier bridges the gap between academic knowledge and practical coding skills.
          Learn step by step, work on real projects, and prepare for top tech interviews.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-primary">Get Started</button>
          <button className="btn btn-outline-dark">Explore Roadmaps</button>
        </div>
      </section>

      {/* 💡 WHY SKILLFORGE */}
      <section className="why">

        <div className="why-row">
          <img src="/MyImages/Student1.png" alt="learning" />
          <div className="why-text">
            <h3>Learn The Right Way</h3>
            <p>
              Fresh graduates often struggle to apply theoretical knowledge. SkillForge gives you
              a structured roadmap with hands-on practice to bridge this gap.
            </p>
          </div>
        </div>

        <div className="why-row reverse">
          <img src="/MyImages/Student2.png" alt="practice" />
          <div className="why-text">
            <h3>Practice Real Problems</h3>
            <p>
              Solve coding assignments, challenges, and problems similar to industry scenarios. 
              Develop debugging and problem-solving skills consistently.
            </p>
          </div>
        </div>

        <div className="why-row">
          <img src="/MyImages/Cap.png" alt="projects" />
          <div className="why-text">
            <h3>Build Real Projects</h3>
            <p>
              Work on industry-level projects to showcase your skills on your resume.
              Stand out to recruiters with portfolio-worthy work.
            </p>
          </div>
        </div>

        <div className="why-row reverse">
          <img src="/MyImages/Excited.png" alt="success" />
          <div className="why-text">
            <h3>Get Job Ready</h3>
            <p>
              Prepare for interviews, gain confidence, and achieve your dream job
              with mock interviews and hands-on guidance.
            </p>
          </div>
        </div>

      </section>

      {/* 🚀 CTA SECTION */}
      <section className="cta text-center">
        <div className="cta-content">
          <h2 className="cta-title">Start Your Coding Journey Today 🚀</h2>
          <p className="cta-text">
            SkillForge helps fresh graduates turn academic knowledge into practical skills.
            Learn by doing, build real-world projects, solve coding challenges,
            and prepare to impress top tech recruiters. Join thousands of students
            transforming their careers with SkillForge.
          </p>
          <button className="btn btn-primary cta-button mt-3">Make CodeToCarrer</button>
        </div>
      </section>

    </div>
  );
}
