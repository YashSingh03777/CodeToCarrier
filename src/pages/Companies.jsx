import React from "react";

const companies = [
  {
    name: "TCS",
    image: "/MyImages/TCS.png",
    description: "Tata Consultancy Services: IT services, consulting, and business solutions.",
  },
  {
    name: "Infosys",
    image: "/MyImages/Infosys.png",
    description: "Infosys: Global leader in technology services and consulting.",
  },
  {
    name: "Wipro",
    image: "/MyImages/Wipro.png",
    description: "Wipro: IT services, cloud solutions, and digital transformation.",
  },
  {
    name: "Amazon",
    image: "/MyImages/amazon.png",
    description: "Amazon: E-commerce, cloud computing (AWS), and AI solutions.",
  },
  {
    name: "Google",
    image: "/MyImages/Google.png",
    description: "Google: Search engine, cloud services, and AI research.",
  },
  {
    name: "Microsoft",
    image: "/MyImages/Microsoft.png",
    description: "Microsoft: Software, cloud services (Azure), and enterprise solutions.",
  },
  {
    name: "Adobe",
    image: "/MyImages/Adobe.png",
    description: "Adobe: Creative software, digital media, and document management.",
  },
  {
    name: "Flipkart",
    image: "/MyImages/Flipkart.png",
    description: "Flipkart: Leading Indian e-commerce platform.",
  },
  {
    name: "Accenture",
    image: "/MyImages/Accenture.png",
    description: "Accenture: Consulting, strategy, digital, and technology services.",
  },
  {
    name: "IBM",
    image: "/MyImages/IBM.png",
    description: "IBM: IT services, cloud computing, and AI solutions.",
  },
  {
    name: "Paytm",
    image: "/MyImages/Paytm.png",
    description: "Paytm: Digital payments, fintech, and mobile wallet services.",
  },
  {
    name: "Byjus",
    image: "/MyImages/Byjus.png",
    description: "Byju's: EdTech platform offering learning apps and courses.",
  },
];

export default function Companies() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Top Companies</h1>
      <div className="row g-4">
        {companies.map((company, index) => (
          <div key={index} className="col-md-4 col-sm-6">
            <div className="card h-100 shadow-sm">
              <img
                src={company.image}
                className="card-img-top"
                alt={company.name}
                style={{ maxHeight: "150px", objectFit: "contain", padding: "20px" }}
              />
              <div className="card-body">
                <h5 className="card-title">{company.name}</h5>
                <p className="card-text">{company.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
