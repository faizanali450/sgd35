"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          alt="Computer About"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">About This Project</h1>
        <p className="text-lg text-gray-300">
          This website is built with Next.js 15 and styled using Tailwind CSS, focusing on technology and innovation.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
