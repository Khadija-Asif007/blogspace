"use client";
import React from "react";
import Image from "next/image";

const Posts: React.FC = () => {
  // simple mock posts data
  const posts = [
    {
      id: "post-1",
      title: "How I Built My First Project",
      date: "Aug 12, 2025",
      excerpt: "A short story about learning, debugging and launching the first small project.",
      img: "/post1.jpg",
    },
    {
      id: "post-2",
      title: "Design Tips for Clean UI",
      date: "Jul 28, 2025",
      excerpt: "Simple rules to make your interfaces breathe and feel organized.",
      img: "/post2.jpg",
    },
    {
      id: "post-3",
      title: "Productivity Tools I Use",
      date: "Jun 10, 2025",
      excerpt: "Apps and workflows that help me ship work consistently.",
      img: "/post1.jpg",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6">All Posts</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map(post => (
          <article key={post.id} className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
            <div className="relative h-44">
              <Image src={post.img} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-5 flex flex-col gap-3 flex-grow">
              <div className="text-sm text-slate-500">{post.date}</div>
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <p className="text-slate-700 flex-grow">{post.excerpt}</p>
              <a href={`#${post.id}`} className="text-indigo-600 font-medium mt-2 self-start hover:underline">Read →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Posts;
