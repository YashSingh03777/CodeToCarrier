import React from "react";

const sessions = [
  {
    title: "Find User in Small Database",
    mentor: "Binary Search",
    time: "Difficulty: Easy",
    duration: "Real World: Searching in sorted datasets",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Find User in 10,000 Users",
    mentor: "Binary Search",
    time: "Difficulty: Easy",
    duration: "Real World: Large-scale database search",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Fix Login API Bug",
    mentor: "Authentication / JWT",
    time: "Difficulty: Easy",
    duration: "Real World: Secure login in web apps",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Build Todo List App",
    mentor: "CRUD + React + Backend",
    time: "Difficulty: Easy",
    duration: "Real World: Productivity / Project management apps",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Find Product in Rotated Inventory",
    mentor: "Modified Binary Search",
    time: "Difficulty: Medium",
    duration: "Real World: Warehouses, caching, inventory systems",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Top Trending Hashtags",
    mentor: "HashMap + Heap",
    time: "Difficulty: Medium",
    duration: "Real World: Social media analytics",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Detect Infinite Loop",
    mentor: "Fast & Slow Pointer",
    time: "Difficulty: Medium",
    duration: "Real World: OS processes, memory management",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Shortest Route (Graph / Dijkstra)",
    mentor: "Graph + Priority Queue",
    time: "Difficulty: Hard",
    duration: "Real World: GPS, delivery apps, route optimization",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "User Registration Flow",
    mentor: "Form Validation + MongoDB",
    time: "Difficulty: Medium",
    duration: "Real World: Onboarding users in web apps",
    price: "",
    status: "Solve Problem →",
  },
  {
    title: "Debug Broken API Call",
    mentor: "API Integration + Debugging",
    time: "Difficulty: Medium",
    duration: "Real World: Seamless frontend-backend communication",
    price: "",
    status: "Solve Problem →",
  },
];

export default function Real() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Real-World Coding Problems</h1>
      <div className="row g-4">
        {sessions.map((session, index) => (
          <div key={index} className="col-md-6 col-lg-4">
            <div className="p-3 border rounded h-100 d-flex flex-column justify-content-between">
              <div>
                <h5>{session.title}</h5>
                <p className="mb-1"><strong>Concept:</strong> {session.mentor}</p>
                <p className="mb-1">{session.time}</p>
                <p className="mb-1">{session.duration}</p>
              </div>
              <span className="badge bg-primary">{session.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
