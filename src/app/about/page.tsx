"use client";
import React from "react";
import Image from "next/image";

const AboutAuthor: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <Image src="/about.jpg" alt="Author" width={520} height={420} className="rounded-lg shadow-md object-cover" />
      </div>

      <div>
        <h2 className="text-3xl font-bold text-indigo-600 mb-4">About the Author</h2>
        <p className="text-lg text-gray-700 mb-4">
          Hi — I'm Khadija, a web developer and designer who loves building small projects and sharing what I learn.
          This blog is a place for short tutorials, project notes, and design ideas.
        </p>
        <p className="text-gray-700">
          When I'm not coding I enjoy sketching UI concepts and trying new recipes. Follow along for weekly posts and experiments.
        </p>
      </div>
    </section>
  );
};

export default AboutAuthor;
