// src/app/page.tsx
import React from 'react';
import Image from 'next/image';
import { Lightbulb, Rocket, Users } from 'lucide-react'; // Assuming you install lucide-react for icons

// If you haven't installed lucide-react, run: npm install lucide-react

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800">
      {/* Optional: Simple Header/Nav placeholder */}
      <header className="py-4 px-6 md:px-12 bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-900">Abdul Basit</div>
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Home</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">About</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Services</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Contact</a>
          </nav>
          <button className="md:hidden p-2 rounded-md hover:bg-gray-100">
            {/* Hamburger Icon Placeholder */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center bg-gray-900">
        <Image
          src="/aii.jpg"
          alt="Modern office environment"
          layout="fill"
          objectFit="cover"
          className="opacity-40"
          priority
        />
        <div className="relative z-10 max-w-4xl px-6 text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Innovate. Create. Elevate.
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Delivering cutting-edge solutions for a dynamic digital world.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1">
            Discover Our Work
          </button>
        </div>
      </section>

      {/* About Us / Mission Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Vision: Driving Success Through Innovation
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              We are a team of dedicated professionals committed to turning complex challenges into elegant solutions. Our mission is to empower businesses with technology that not only meets their needs but anticipates future demands, ensuring sustainable growth and competitive advantage.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With a focus on collaboration and client-centric approaches, we build lasting partnerships and deliver results that speak for themselves.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/aii.jpg"
                alt="Team working together"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services/Offerings Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service 1 */}
            <div className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <Lightbulb className="w-16 h-16 text-blue-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Strategic Consulting
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Expert guidance to navigate the complexities of digital transformation and achieve your business objectives.
              </p>
            </div>

            {/* Service 2 */}
            <div className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <Rocket className="w-16 h-16 text-blue-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Full-Stack Development
              </h3>
              <p className="text-gray-600 leading-relaxed">
                From concept to deployment, we build scalable and secure web and mobile applications.
              </p>
            </div>

            {/* Service 3 */}
            <div className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <Users className="w-16 h-16 text-blue-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                UX/UI Design
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Crafting intuitive and engaging user experiences that delight your audience and drive conversion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-blue-700 py-16 md:py-20 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto">
            Let's discuss how our expertise can help bring your ideas to life.
          </p>
          <button className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-4 px-10 rounded-full shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 text-lg">
            Get a Free Consultation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <div className="container mx-auto px-6">
          <p className="mb-4">&copy; {new Date().getFullYear()} YourBrand. All rights reserved.</p>
          <div className="flex justify-center space-x-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;