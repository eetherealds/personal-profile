import { FaPaperPlane } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav
      className="bg-white relative flex items-center justify-center"
      style={{
        height: '88px',
        boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div className="max-w-7xl w-full mx-auto px-16 relative flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center" style={{ width: '21px', height: '24px' }}>
            <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.5 0L0 12H10.5V24L21 12H10.5V0Z" fill="#7755FF"/>
            </svg>
          </div>
          <span
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '20px',
              lineHeight: '20px',
              fontWeight: 700,
              letterSpacing: '0.5px',
              color: '#232946',
            }}
          >
            MyProfile
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2" style={{ gap: '31px' }}>
          <a
            href="#about"
            className="hover:text-purple-600 transition-colors"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px',
              lineHeight: '16px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-purple-600 transition-colors"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px',
              lineHeight: '16px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            Skills
          </a>
          <a
            href="#portfolio"
            className="hover:text-purple-600 transition-colors"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px',
              lineHeight: '16px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            Portfolio
          </a>
          <a
            href="#contact"
            className="hover:text-purple-600 transition-colors"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px',
              lineHeight: '16px',
              fontWeight: 600,
              color: '#000000',
            }}
          >
            Contact
          </a>
        </nav>

        {/* Hire Me Button */}
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 rounded-lg hover:opacity-90 transition-opacity"
          style={{
            width: '116.33px',
            height: '40px',
            background: 'linear-gradient(90deg, #7755FF 0%, #FF54B0 100%)',
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.1)',
          }}
        >
          <FaPaperPlane style={{ width: '16px', height: '16px', color: '#FFFFFF' }} />
          <span
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px',
              lineHeight: '24px',
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            Hire Me
          </span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
