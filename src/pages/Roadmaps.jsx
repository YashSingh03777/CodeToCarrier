import React from "react";
import "./Roadmaps.css";

const roadmapData = [
  {
    year: "1st Year",
    title: "Foundations",
    description: `
- Learn programming basics using Python, C, or C++.
- Focus on variables, loops, functions, and conditional statements.
- Study basic mathematics: discrete math, linear algebra, probability.
- Understand computer fundamentals like OS, memory, and file systems.
- Learn Git and GitHub basics for version control.
- Projects: simple console programs (calculator, games) and a basic HTML webpage.
`,
    image: "/MyImages/Learn.png",
  },
  {
    year: "2nd Year",
    title: "Core Development Skills",
    description: `
- Start learning Data Structures and Algorithms: Arrays, Linked Lists, Trees, Graphs, Sorting, Searching.
- Understand Object-Oriented Programming: Classes, Inheritance, Encapsulation.
- Learn frontend basics: HTML, CSS, JavaScript.
- Learn SQL and basic database queries.
- Practice coding regularly on platforms like LeetCode and HackerRank.
- Projects: Personal website, mini-projects like To-do apps, simple CRUD applications.
`,
    image: "/MyImages/College.png",
  },
  {
    year: "3rd Year",
    title: "Specialization",
    description: `
- Choose a specialization: Frontend (React, Tailwind), Backend (Node.js, Express, Flask/Django), or Fullstack.
- Learn to work with APIs: RESTful APIs, JSON, Postman.
- Advanced DSA: Dynamic Programming, Graph algorithms.
- Introduction to cloud computing: AWS, Azure, or GCP basics.
- Participate in hackathons and open-source contributions.
- Projects: Fullstack applications like blog sites, e-commerce platforms, or chat apps.
`,
    image: "/MyImages/Book.png",
  },
  {
    year: "4th Year",
    title: "Industry Ready",
    description: `
- Focus on internship experience and real-world projects.
- Prepare for placements: coding interviews, aptitude, and behavioral interviews.
- Learn system design basics and scalable architecture concepts.
- Improve professional skills: teamwork, agile methodology, code reviews.
- Projects: Capstone project solving a real-world problem, polished GitHub portfolio.
- Build strong LinkedIn presence and resume.
`,
    image: "/MyImages/Corporate.png",
  },
];

export default function Roadmaps() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">My Coding Roadmap </h1>
      {roadmapData.map((item, index) => (
        <div
          key={index}
          className={`row roadmap-item align-items-center mb-5 ${
            index % 2 === 0 ? "flex-row" : "flex-row-reverse"
          }`}
        >
          <div className="col-md-4 text-center">
            <img
              src={item.image}
              alt={item.title}
              className="img-fluid roadmap-image"
            />
          </div>
          <div className="col-md-8">
            <h2>{item.year} - {item.title}</h2>
            <pre>{item.description}</pre>
          </div>
        </div>
      ))}
    </div>
  );
}
