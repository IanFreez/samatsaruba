export default function LogoutIconAnimate() {
  return (
    <div className="w-40 h-32 flex items-center justify-center bg-white rounded-xl shadow">
      <svg
        width="120"
        height="80"
        viewBox="0 0 120 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Red background shape */}
        <ellipse cx="60" cy="40" rx="28" ry="22" fill="#FF4D2D" />

        {/* Door frame */}
        <rect
          x="34"
          y="18"
          width="22"
          height="44"
          rx="2"
          stroke="#111"
          strokeWidth="2"
          fill="#fff"
        />

        {/* Door (animated) */}
        <rect
          x="36"
          y="20"
          width="18"
          height="40"
          rx="2"
          fill="#fff"
          stroke="#111"
          strokeWidth="2"
          className="door"
        />

        {/* Door knob */}
        <circle cx="50" cy="40" r="2" fill="#111" />

        {/* Arrow (animated) */}
        <g className="arrow">
          <line
            x1="64"
            y1="40"
            x2="86"
            y2="40"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <polyline
            points="80,34 86,40 80,46"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <style>{`
          .door {
            transform-origin: left center;
            animation: doorOpen 2s ease-in-out infinite;
          }

          .arrow {
            animation: arrowMove 2s ease-in-out infinite;
          }

          @keyframes doorOpen {
            0% {
              transform: rotate(0deg);
            }
            40% {
              transform: rotate(-18deg);
            }
            100% {
              transform: rotate(0deg);
            }
          }

          @keyframes arrowMove {
            0% {
              opacity: 0;
              transform: translateX(0);
            }
            40% {
              opacity: 1;
              transform: translateX(6px);
            }
            100% {
              opacity: 0;
              transform: translateX(0);
            }
          }
        `}</style>
      </svg>
    </div>
  )
}
