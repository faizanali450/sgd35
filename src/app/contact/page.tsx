"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
          alt="Computer Contact"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-300">
          Get in touch for tech collaborations, projects, and coding consultations.
        </p>
      </div>
    </section>
  );
};

export default ContactPage;
