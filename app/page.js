"use client";

import { useState } from "react";
import { FiSearch, FiHeart, FiSend } from "react-icons/fi";
import SwipeDeck from "@/components/SwipeDeck";

const JOBS = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "ABC Corp",
    location: "Mumbai",
    salary: "₹ 12,00,000",
    description:
      "React, JavaScript, CSS expert. Pixel-perfect UI and performance tuning. Experience with design systems preferred.",
    ad: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "XYZ Ltd",
    location: "Bangalore",
    salary: "₹ 15,50,000",
    description:
      "Node.js, Express, MongoDB/Postgres. Build APIs, queues and microservices. Cloud experience is a plus.",
    ad: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Product Designer",
    company: "Design House",
    location: "Delhi",
    salary: "₹ 11,20,000",
    description:
      "Figma, UX research, prototyping. Work closely with engineers to ship delightful experiences.",
    ad: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Fullstack Engineer",
    company: "Tech Solutions",
    location: "Pune",
    salary: "₹ 18,00,000",
    description:
      "React + Node. Ownership mindset. Build from idea to production with CI/CD.",
    ad: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Page() {
  return (
    <div className="wrapper">
      <h2 className="header">JOBSS</h2>

      <div className="search">
        <FiSearch />
        <input placeholder="Job search" />
      </div>

      <SwipeDeck
        items={JOBS}
        renderCard={(job) => (
          <div className="card">
            <div className="job-top">
              <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
                {job.title}
              </h1>
              <button className="btn-apply">Apply</button>
            </div>

            <div className="meta">
              {job.company} — {job.location}
            </div>
            <div className="salary">{job.salary}</div>

            <p className="desc">
              {job.description} <a href="#">more</a>
            </p>

            <div className="actions">
              <FiHeart size={22} />
              <FiSend size={22} />
            </div>

            <div className="ad">
              <img src={job.ad} alt="ad" />
            </div>
          </div>
        )}
      />

      <div className="hint">Swipe up / down for next / previous</div>
    </div>
  );
}
