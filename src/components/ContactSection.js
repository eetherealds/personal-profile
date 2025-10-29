import { useState } from 'react';
import { FaEnvelope, FaPhone, FaInstagram, FaGithub, FaDribbble, FaLinkedin } from 'react-icons/fa';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="flex items-center justify-center bg-gradient-to-br from-[#E0EAFE] to-[#F9E5FF] py-16 sm:py-20 md:py-24"
    >
      <div className="w-full max-w-7xl px-6 sm:px-10 md:px-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-10 md:gap-16 lg:gap-[48px]">
          
          {/* LEFT SIDE */}
          <div className="flex-5 w-full md:w-[330px] text-center md:text-left">
            <h2
              className="font-extrabold text-[700] text-[#232946] mb-0 md:mb-[30px]"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '30px',
                lineHeight: '30px'
              }}
            >
              Contact Me
            </h2>

            <p
              className="mx-auto md:mx-0 mb-16 md:mb-[70px] max-w-[370px]"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '18px',
                lineHeight: '28px',
                fontWeight: 400,
                color: '#5A5F73'
              }}
            >
              Interested working together? Let's talk and make something amazing!
            </p>

            {/* Contact Info */}
            <div className="mb-8 md:mb-[36px]">
              <a
                href="mailto:hello@email.com"
                className="flex items-center justify-center md:justify-start mb-3 hover:opacity-80 transition"
              >
                <FaEnvelope className="w-4 h-4 text-[#7755FF] mr-3" />
                <span
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#7755FF'
                  }}
                >
                  dearnils@outlook.com
                </span>
              </a>
              <a
                href="tel:+6281234567890"
                className="flex items-center justify-center md:justify-start mb-10 hover:opacity-80 transition"
              >
                <FaPhone className="w-4 h-4 text-[#7755FF] mr-3" />
                <span
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#7755FF'
                  }}
                >
                  +62 812-3456-7890
                </span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="w-[21px] h-[21px] text-[#FF54B0] hover:opacity-80" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <FaGithub className="w-[23px] h-[23px] text-[#232946] hover:opacity-80" />
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">
                <FaDribbble className="w-[23px] h-[23px] text-[#7755FF] hover:opacity-80" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="w-[21px] h-[21px] text-[#0077B5] hover:opacity-80" />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE (FORM) */}
          <div
            className="bg-white rounded-2xl w-full max-w-[413px] shadow-[0_8px_10px_rgba(0,0,0,0.1),_0_20px_25px_rgba(0,0,0,0.1)] p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block mb-1 text-[#232946] font-semibold"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px',
                    lineHeight: '24px'
                  }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full h-[50px] border border-[#E0EAFE] rounded-lg px-4 text-[16px] font-poppins text-[#232946] focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block mb-1 text-[#232946] font-semibold"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px',
                    lineHeight: '24px'
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full h-[50px] border border-[#E0EAFE] rounded-lg px-4 text-[16px] font-poppins text-[#232946] focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="mb-7">
                <label
                  htmlFor="message"
                  className="block mb-1 text-[#232946] font-semibold"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px',
                    lineHeight: '24px'
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message..."
                  required
                  className="w-full h-[120px] border border-[#E0EAFE] rounded-lg p-3 text-[16px] font-poppins text-[#232946] resize-none focus:outline-none"
                ></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full h-[48px] rounded-xl text-white font-semibold text-[16px] font-poppins bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-md hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
