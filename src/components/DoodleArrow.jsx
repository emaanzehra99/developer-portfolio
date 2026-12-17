
export default function DoodleArrow({ className = "" }) {
  return (
    <svg
      className={`doodle-arrow ${className}`}
      viewBox="0 0 80 55"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 43
           C17 39, 20 27, 31 21
           C42 14, 51 16, 58 25
           C61 29, 62 33, 61 37"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M48 28
           C52 31, 57 35, 61 38
           C64 33, 67 28, 73 25"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
