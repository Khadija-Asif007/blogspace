"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const Home: React.FC = () => {
  const latest = [
    {
      id: "post-1",
      title: "How I Built My First Project",
      excerpt: "A short story about learning, debugging and launching the first small project.",
      img: "/post1.jpg",
    },
    {
      id: "post-2",
      title: "Design Tips for Clean UI",
      excerpt: "Simple rules to make your interfaces breathe and feel organized.",
      img: "/post2.jpg",
    },
  ];

  return (
    <section>
      {/* Hero */}
      <div className="relative w-full h-[420px]">
        <Image src="/hero.jpg" alt="Blog hero" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-3xl">Thoughts, tutorials, and experiments — welcome to my blog.</h1>
          <p className="mt-4 text-lg text-slate-200 max-w-2xl">
            I write about web development, design, and productivity — practical stuff you can use.
          </p>
        </div>
      </div>

      {/* Latest posts */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">Latest Posts</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {latest.map(p => (
            <article key={p.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="relative h-48">
                <Image src={p.img} alt={p.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-700 mb-4">{p.excerpt}</p>
                <Link href={`/posts#${p.id}`} className="text-indigo-600 font-medium hover:underline">Read more →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
