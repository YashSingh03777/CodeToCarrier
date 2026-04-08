import React from "react";
import "./Packages.css";

const companies = [
  {
    name: "TCS Ninja",
    ctc: "3.87 LPA",
    level: "Ninja Level",
    dsa: "No DSA required",
    skills: "Good Communication, Aptitude, Logical reasoning",
    test: "Online Aptitude + HR Round",
    hiringTime: "Every year: Sep-Oct",
    image: "/MyImages/TCS.png",
  },
  {
    name: "TCS Digital",
    ctc: "8 LPA",
    level: "Digital Level",
    dsa: "Basic Array and String",
    skills: "Aptitude, Communication, Problem Solving",
    test: "Online Coding + HR Round",
    hiringTime: "Every year: Nov-Dec",
    image: "/MyImages/TCSDIGITAL.png",
  },
  {
    name: "TCS Prime",
    ctc: "12 LPA",
    level: "Prime Level",
    dsa: "Graph, HashMap",
    skills: "DSA, Logical Reasoning, Communication",
    test: "Online Coding + Technical + HR",
    hiringTime: "Every year: Jan-Feb",
    image: "/MyImages/TCSPRIME.png",
  },
  {
    name: "Infosys",
    ctc: "4.5 LPA",
    level: "Ninja Level",
    dsa: "Basic Array & String",
    skills: "Aptitude, Communication",
    test: "Online Aptitude + HR",
    hiringTime: "Every year: Sep-Oct",
    image: "/MyImages/Infosys.png",
  },
  {
    name: "Wipro",
    ctc: "4 LPA",
    level: "Ninja Level",
    dsa: "No DSA required",
    skills: "Aptitude, Communication",
    test: "Online Test + HR",
    hiringTime: "Every year: Aug-Sep",
    image: "/MyImages/Wipro.png",
  },
  {
    name: "Amazon",
    ctc: "15 LPA",
    level: "SDE Level",
    dsa: "Array, String, Trees, HashMap",
    skills: "DSA, Problem Solving, Communication",
    test: "Online Coding + Technical + HR",
    hiringTime: "Every year: Feb-Mar",
    image: "/MyImages/amazon.png",
  },
  {
    name: "Google",
    ctc: "30 LPA",
    level: "SDE Level",
    dsa: "DSA + System Design basics",
    skills: "DSA, Problem Solving, Communication",
    test: "Online Test + Technical + HR",
    hiringTime: "Every year: Feb-Mar",
    image: "/MyImages/Google.png",
  },
  {
    name: "Microsoft",
    ctc: "28 LPA",
    level: "SDE Level",
    dsa: "Array, Graph, String",
    skills: "DSA, Problem Solving, Communication",
    test: "Online Coding + Technical + HR",
    hiringTime: "Every year: Jan-Feb",
    image: "/MyImages/Microsoft.png",
  },
  {
    name: "Adobe",
    ctc: "25 LPA",
    level: "Digital Level",
    dsa: "Basic DSA + Array & String",
    skills: "Problem Solving, Communication, Aptitude",
    test: "Online Test + HR",
    hiringTime: "Every year: Nov-Dec",
    image: "/MyImages/Adobe.png",
  },
  {
    name: "Flipkart",
    ctc: "18 LPA",
    level: "Prime Level",
    dsa: "Graph, HashMap, Array",
    skills: "DSA, Problem Solving, Logical reasoning",
    test: "Online Coding + Technical + HR",
    hiringTime: "Every year: Jan-Feb",
    image: "/MyImages/Flipkart.png",
  },
  {
    name: "Accenture",
    ctc: "4.2 LPA",
    level: "Ninja Level",
    dsa: "No DSA required",
    skills: "Aptitude, Communication",
    test: "Online Aptitude + HR",
    hiringTime: "Every year: Sep-Oct",
    image: "/MyImages/Accenture.png",
  },
  {
    name: "IBM",
    ctc: "5 LPA",
    level: "Digital Level",
    dsa: "Basic Array and String",
    skills: "Aptitude, Communication, Problem Solving",
    test: "Online Coding + HR",
    hiringTime: "Every year: Nov-Dec",
    image: "/MyImages/IBM.png",
  },
  {
    name: "Paytm",
    ctc: "15 LPA",
    level: "Prime Level",
    dsa: "Graph, HashMap, Advanced Arrays",
    skills: "DSA, Logical Reasoning, Communication",
    test: "Online Coding + Technical + HR",
    hiringTime: "Every year: Jan-Feb",
    image: "/MyImages/Paytm.png",
  },
  {
    name: "Byjus",
    ctc: "6 LPA",
    level: "Digital Level",
    dsa: "Basic DSA + Problem Solving",
    skills: "Aptitude, Communication",
    test: "Online Test + HR",
    hiringTime: "Every year: Sep-Oct",
    image: "/MyImages/Byjus.png",
  },
  {
    name: "Oracle",
    ctc: "20 LPA",
    level: "Prime Level",
    dsa: "Graph, HashMap, Advanced DSA",
    skills: "DSA, Problem Solving, System Design",
    test: "Online Coding + Technical + HR",
    hiringTime: "Every year: Feb-Mar",
    image: "/MyImages/Oracle.png",
  },
];

export default function Packages() {
  return (
    <div className="packages-container">
      <h1 className="text-center mb-5">Company Packages & Levels 💼</h1>
      <div className="packages-list">
        {companies.map((company, index) => (
          <section key={index} className="company-section">
            <div className="company-content">
              <div className="company-image">
                <img src={company.image} alt={company.name} />
              </div>
              <div className="company-info">
                <h2>{company.name}</h2>
                <p><strong>CTC:</strong> {company.ctc}</p>
                <p><strong>Level:</strong> {company.level}</p>
                <p><strong>DSA Required:</strong> {company.dsa}</p>
                <p><strong>Skills:</strong> {company.skills}</p>
                <p><strong>Test Pattern:</strong> {company.test}</p>
                <p><strong>Hiring Time:</strong> {company.hiringTime}</p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
