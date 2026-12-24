import React from 'react';

/**
 * Realistic Blue-Ink Office Seal / Stamp for Gupta Computer Class
 */
export const GCCOfficialStamp: React.FC<{ className?: string; stampUrl?: string }> = ({
  className = 'w-24 h-24',
  stampUrl = '/stamp.png'
}) => {
  const [imgError, setImgError] = React.useState(false);
  const src = stampUrl || '/stamp.png';

  if (!imgError) {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <img
          src={src}
          alt="Gupta Computer Class Official Stamp"
          className="w-full h-full object-contain opacity-90 mix-blend-multiply dark:mix-blend-normal filter drop-shadow-sm"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full text-blue-800 opacity-85 filter drop-shadow-sm"
        fill="currentColor"
      >
        <circle cx="100" cy="100" r="94" fill="none" stroke="#1e40af" strokeWidth="4" strokeDasharray="12 2" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="#1d4ed8" strokeWidth="3" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="#1e40af" strokeWidth="1.5" />
        <path id="stampTextPath" d="M 22, 100 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" fill="none" />
        <text className="text-[10.5px] font-extrabold uppercase tracking-widest fill-blue-900 font-sans">
          <textPath href="#stampTextPath" startOffset="50%" textAnchor="middle">
            ★ GUPTA COMPUTER CLASS ★ DELHI
          </textPath>
        </text>
        <circle cx="100" cy="100" r="56" fill="none" stroke="#1e40af" strokeWidth="2" />
        <g transform="translate(100, 100)">
          <text x="0" y="5" textAnchor="middle" className="text-[15px] font-black uppercase tracking-wider fill-blue-950 font-sans">
            DELHI
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Realistic Cursive Signature for Vikas Kumar Gupta (Founder & CEO)
 */
export const VikasSirSignature: React.FC<{ className?: string; signatureUrl?: string }> = ({
  className = 'w-36 h-12',
  signatureUrl = '/image.png'
}) => {
  const [imgError, setImgError] = React.useState(false);
  const src = signatureUrl || '/image.png';

  if (imgError) {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 260 75"
          className="w-full h-full text-blue-950 dark:text-blue-900 transform -rotate-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Artistic Fluent Signature Fallback */}
          <path d="M 20 45 C 35 15, 45 10, 42 60 C 40 70, 52 25, 62 35 C 72 45, 68 58, 80 42 C 90 32, 98 52, 110 38 C 120 28, 128 55, 142 40" />
          <path d="M 45 32 C 75 28, 125 25, 180 30" strokeWidth="1.8" />
          <path d="M 135 48 C 150 22, 162 18, 168 55 C 172 60, 184 32, 192 40 C 202 48, 218 35, 238 45" />
          <path d="M 22 62 C 85 56, 165 58, 230 54" strokeWidth="2" strokeDasharray="220" />
          <circle cx="234" cy="52" r="1.8" fill="currentColor" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img
        src={src}
        alt="Vikas Kumar Gupta Signature"
        className="max-h-full max-w-full object-contain filter drop-shadow-sm mix-blend-multiply dark:mix-blend-normal"
        onError={() => setImgError(true)}
      />
    </div>
  );
};
