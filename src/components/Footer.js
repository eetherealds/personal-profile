import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer
      className="bg-white flex items-center justify-center"
      style={{ height: '84px' }}
    >
      <div className="flex items-center justify-center gap-1">
        <p
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            lineHeight: '21px',
            color: '#5A5F73',
            textAlign: 'center',
          }}
        >
          © 2025 Dearni Lambardo. Crafted with
        </p>
        <FaHeart
          style={{
            width: '14px',
            height: '14px',
            color: '#FF54B0',
            marginTop: '2px'
          }}
        />
        <p
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            lineHeight: '21px',
            color: '#5A5F73',
            textAlign: 'center',
          }}
        >
          in Depok.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
