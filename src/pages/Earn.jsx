import React from "react";

export default function Earn() {
  const earnSections = [
    {
      title: "Earn by Sharing Notes & Teaching",
      description: `Students can upload their own notes on the platform and earn whenever other students download them. 
Additionally, students can teach courses or mentor peers based on their knowledge and ratings. 
Highly rated students get more visibility and higher earning potential.`,
      image: "/MyImages/Earn.png",
      reverse: false,
    },
    {
      title: "Monetize Video Lectures & Notes",
      description: `Students who create high-quality video lectures or detailed notes can earn money. 
The platform also provides internship opportunities and allows companies to directly interview top-performing students. 
Earnings depend on student ratings, views, and engagement.`,
      image: "/MyImages/Teach.png",
      reverse: true,
    },
    {
      title: "Group Study & Affordable Learning",
      description: `Students who cannot afford certain video lectures can purchase them at a low cost from peers. 
They can also form study groups to learn together and reduce costs. 
This encourages collaborative learning while providing earning opportunities for creators.`,
      image: "/MyImages/Group.png",
      reverse: false,
    },
  ];

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">Earn on Our Platform 💰</h1>

      {earnSections.map((section, index) => (
        <div
          key={index}
          className={`row align-items-center mb-5 ${
            section.reverse ? "flex-row-reverse" : "flex-row"
          }`}
        >
          <div className="col-md-5 text-center mb-3 mb-md-0">
            <img
              src={section.image}
              alt={section.title}
              className="img-fluid rounded shadow-lg"
            />
          </div>
          <div className="col-md-7">
            <h3>{section.title}</h3>
            <p style={{ whiteSpace: "pre-line" }}>{section.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
