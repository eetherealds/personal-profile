import { FaPencilRuler, FaCode, FaLightbulb, FaBolt } from 'react-icons/fa';

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="bg-white flex items-center justify-center py-16 px-6 sm:px-10 md:px-16"
      style={{ minHeight: '476px' }}
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Title */}
        <h2
          className="text-center mb-16 sm:mb-20"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '32px',
            lineHeight: '30px',
            fontWeight: 1000,
            color: '#black',
          }}
        >
          My Skills
        </h2>

        {/* Skills Grid */}
        <div
          className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-4 
            gap-4
            md:gap-2
            justify-items-center
          "
        >
          {/* === Card 1: UI/UX Design === */}
          <div
            className="flex flex-col items-center rounded-2xl w-[220px] h-[192px]"
            style={{
              background: '#F0E7FF',
              boxShadow:
                '0px 1px 2px rgba(0, 0, 0, 0.1), 0px 1px 3px rgba(0, 0, 0, 0.1)',
              padding: '32px 0',
            }}
          >
            <FaPencilRuler
              style={{
                width: '40.5px',
                height: '36px',
                color: '#FF54B0',
                marginBottom: '16px',
              }}
            />
            <h3
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '18px',
                lineHeight: '27px',
                fontWeight: 700,
                color: '#232946',
                marginBottom: '8px',
              }}
            >
              UI/UX Design
            </h3>
            <p
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                lineHeight: '21px',
                fontWeight: 400,
                color: '#5A5F73',
                textAlign: 'center',
              }}
            >
              Figma
            </p>
          </div>

          {/* === Card 2: Frontend Dev === */}
          <div
            className="flex flex-col items-center rounded-2xl w-[220px] h-[192px]"
            style={{
              background: '#E0EAFE',
              boxShadow:
                '0px 1px 2px rgba(0, 0, 0, 0.1), 0px 1px 3px rgba(0, 0, 0, 0.1)',
              padding: '32px 0',
            }}
          >
            <FaCode
              style={{
                width: '45px',
                height: '36px',
                color: '#7755FF',
                marginBottom: '16px',
              }}
            />
            <h3
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '18px',
                lineHeight: '27px',
                fontWeight: 700,
                color: '#232946',
                marginBottom: '8px',
              }}
            >
              Frontend Dev
            </h3>
            <p
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                lineHeight: '21px',
                fontWeight: 400,
                color: '#5A5F73',
                textAlign: 'center',
              }}
            >
              React, Vue, Tailwind, CSS, HTML
            </p>
          </div>

          {/* === Card 3: Branding === */}
          <div
            className="flex flex-col items-center rounded-2xl w-[220px] h-[192px]"
            style={{
              background: '#FFE978',
              boxShadow:
                '0px 1px 2px rgba(0, 0, 0, 0.1), 0px 1px 3px rgba(0, 0, 0, 0.1)',
              padding: '32px 0',
            }}
          >
            <FaLightbulb
              style={{
                width: '36px',
                height: '36px',
                color: '#EAB308',
                marginBottom: '16px',
              }}
            />
            <h3
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '18px',
                lineHeight: '27px',
                fontWeight: 700,
                color: '#232946',
                marginBottom: '8px',
              }}
            >
              Branding
            </h3>
            <p
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                lineHeight: '21px',
                fontWeight: 400,
                color: '#5A5F73',
                textAlign: 'center',
              }}
            >
              Logo, Identity, Print
            </p>
          </div>

          {/* === Card 4: Motion Graphic === */}
          <div
            className="flex flex-col items-center rounded-2xl w-[220px] h-[192px]"
            style={{
              background: '#E0EAFE',
              boxShadow:
                '0px 1px 2px rgba(0, 0, 0, 0.1), 0px 1px 3px rgba(0, 0, 0, 0.1)',
              padding: '32px 0',
            }}
          >
            <FaBolt
              style={{
                width: '31.5px',
                height: '36px',
                color: '#7755FF',
                marginBottom: '16px',
              }}
            />
            <h3
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '18px',
                lineHeight: '27px',
                fontWeight: 700,
                color: '#232946',
                marginBottom: '8px',
              }}
            >
              Motion Graphic
            </h3>
            <p
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                lineHeight: '21px',
                fontWeight: 400,
                color: '#5A5F73',
                textAlign: 'center',
              }}
            >
              After Effects, Lottie
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
