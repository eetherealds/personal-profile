import { FaInstagram, FaGithub, FaDribbble, FaLinkedin, FaTrophy } from 'react-icons/fa';
import profileImage from '../assets/profile.jpg';

const ProfileCard = () => {
  return (
    <section
      id="home"
      className="relative flex items-center bg-gradient-to-r from-[#E0EAFE] to-[#F9E5FF] py-16 md:py-24"
    >
      <div className="max-w-7xl w-full mx-auto px-6 md:px-16 flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-0">
        
        {/* Left Content */}
        <div className="relative flex flex-col items-center md:items-start text-center md:text-left max-w-xl md:max-w-2xl">
          {/* Hello Text */}
          <p className="font-poppins text-[14px] font-bold tracking-[1.4px] text-[#7755FF] mb-4">
            Hello, I'm
          </p>

          {/* Main Title */}
          <h1 className="font-poppins text-[34px] sm:text-[42px] md:text-[48px] leading-tight font-extrabold text-[#232946] mb-6 md:mb-0 max-w-md">
            UI/UX Design & Frontend Developer
          </h1>

          {/* Description */}
          <p className="font-poppins text-[16px] sm:text-[18px] text-[#5A5F73] leading-relaxed mt-6 mb-10 md:mb-0 max-w-md">
            Blending creativity and technology to craft meaningful digital products. I focus on designing intuitive interfaces and building smooth, engaging user experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8 md:mt-10">
            <a
              href="#portfolio"
              className="flex items-center justify-center w-[150px] h-[50px] rounded-xl bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white font-poppins font-semibold text-[16px] shadow-lg hover:opacity-90 transition-all"
            >
              See My Work
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center w-[144px] h-[50px] rounded-xl border border-[#7755FF] text-[#7755FF] font-poppins font-semibold text-[16px] hover:bg-purple-50 transition-all"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-4 mt-8 md:mt-10">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <FaInstagram className="w-[21px] h-[21px] text-[#FF54B0]" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <FaGithub className="w-[23px] h-[23px] text-[#232946]" />
            </a>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <FaDribbble className="w-[23px] h-[23px] text-[#7755FF]" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <FaLinkedin className="w-[21px] h-[21px] text-[#0077B5]" />
            </a>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="relative flex justify-center md:justify-end w-full md:w-[600px]">
          <div className="relative w-[220px] sm:w-[240px] md:w-[256px] h-[220px] sm:h-[240px] md:h-[256px]">
            {/* Decorative Circle */}
            <div className="absolute -left-6 -top-6 w-[180px] sm:w-[192px] h-[180px] sm:h-[192px] rounded-full opacity-20 bg-gradient-to-r from-[#FF54B0] via-[#7755FF] to-[#FFE978]"></div>

            {/* Profile Image */}
            <img
              src={profileImage}
              alt="Profile"
              className="absolute w-full h-full rounded-full object-cover border-4 border-white shadow-2xl"
            />

            {/* Experience Badge */}
            <div className="absolute flex items-center gap-2 rounded-xl" style={{ width: '154.8px', height: '40px', left: '85.2px', top: '200px', background: '#FFFFFF', boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 10px 15px rgba(0, 0, 0, 0.1)', padding: '0 16px', }} >              <FaTrophy className="w-[14px] h-[16px] text-yellow-400" />
              <span className="font-poppins text-[14px] sm:text-[16px] font-semibold text-[#7755FF]">
                5+ Years Exp
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProfileCard;
