import React from 'react';
import { FaCheckCircle, FaPaperPlane } from 'react-icons/fa';
import profileImage from '../assets/profile.jpg';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="bg-gray-50 py-20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        
        {/* Left - Profile Image */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 flex-shrink-0">
          <img
            src={profileImage}
            alt="About Me"
            className="w-full h-full object-cover rounded-2xl border-4 border-[#E0EAFE] shadow-lg"
          />
        </div>

        {/* Right - Text Content */}
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#232946] mb-6">
            About Me
          </h2>
          <p className="text-base md:text-lg text-[#5A5F73] leading-relaxed mb-8">
            <span className="font-semibold">Hi! I'm Dearni Lambardo,</span> a passionate UI Designer and
            Frontend Developer based in Depok, Indonesia. With a background in Informatics and a deep
            interest in design and technology, I love crafting digital experiences that are both visually
            appealing and easy to use.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-10">
            {['UI/UX Design', 'Web Development', 'Branding', 'Motion Graphics'].map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2 bg-[#F0E7FF] px-3 py-2 rounded-lg h-9"
              >
                <FaCheckCircle className="w-3.5 h-3.5 text-[#7755FF]" />
                <span className="text-sm font-semibold text-[#7755FF]">
                  {skill}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white font-semibold text-base shadow-md transition-all hover:opacity-90"
          >
            <FaPaperPlane className="w-4 h-4 text-white" />
            Let's Connect
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
