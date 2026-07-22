export default function Logo({ className = '', textColor = '#0f225b' }) {
  const isWhite = textColor.toLowerCase() === '#ffffff' || textColor.toLowerCase() === '#fff';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* 'A' Emblem Image */}
      <img
        src="/logo-icon-transparent.png"
        alt="Arewa Services Emblem"
        className="h-10 sm:h-11 w-auto object-contain transition-all duration-300"
        style={{
          filter: isWhite
            ? 'brightness(0) invert(1) drop-shadow(0 2px 8px rgba(255,255,255,0.4))'
            : 'drop-shadow(0 2px 6px rgba(15,34,91,0.15))',
        }}
      />
      {/* AREWA SERVICES Text */}
      <div className="text-left select-none">
        <div
          style={{ fontFamily: 'Poppins, sans-serif', color: textColor }}
          className="text-xl font-extrabold leading-none tracking-tight transition-colors duration-300"
        >
          AREWA
        </div>
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            color: textColor,
            opacity: 0.85,
            fontSize: '9.5px',
            letterSpacing: '0.22em',
            fontWeight: 700,
            textTransform: 'uppercase',
          }}
          className="transition-colors duration-300"
        >
          SERVICES
        </div>
      </div>
    </div>
  );
}
