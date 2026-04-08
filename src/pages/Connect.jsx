import React from "react";

export default function Connect() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">Connect with Us 🤝</h1>

      <div className="row align-items-center mb-5">
        {/* Image */}
        <div className="col-md-5 text-center mb-3 mb-md-0">
          <img
            src="/MyImages/Connect.png"
            alt="Connect with Us"
            className="img-fluid rounded shadow-lg"
          />
        </div>

        {/* Text */}
        <div className="col-md-7">
          <h3>How to Join Our Platform</h3>
          <p style={{ whiteSpace: "pre-line" }}>
            - Students can join our platform for a very low monthly fee of ₹400.{"\n"}
            - Top 5 performers of each month will get their fees fully refunded as a reward.{"\n"}
            - We provide a guarantee: you will be placed after completing the program.{"\n"}
            - Students who scored 90+ marks in their 12th class can join for free.{"\n"}
            - They can pay after getting placed with a low interest option, or pay fully upfront if they prefer.{"\n"}
            - Our program ensures high-quality learning and real placement opportunities.
          </p>
        </div>
      </div>
    </div>
  );
}
