"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 max-w-3xl">
        <img
          src="comp.webp"
          alt="Computer Home"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">Welcome to Tech World</h1>
        <p className="text-lg text-gray-300">
          Explore the future of technology, coding, and modern computer systems.
        </p>
      </div>
    </main>
  );
};

export default HomePage;
