export function PizzaIcon({ size = 40, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      width={size}
      height={size}
      className={className}
      aria-label="Icono de Pizza"
    >
      <defs>
        <g id="pizza-base-slice">
          <path
            d="M 183 36 Q 250 16 317 36 Q 324 39 321 48 L 315 62 L 185 62 L 179 48 Q 176 39 183 36 Z"
            fill="#d99b32"
            stroke="#9e6d1c"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M 186 58 Q 250 42 314 58 L 254 222 Q 250 229 246 222 Z"
            fill="#f7df8d"
            stroke="#9e6d1c"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="222" cy="82" r="6.5" fill="#8c6d36" />
          <circle cx="222" cy="148" r="6" fill="#8c6d36" />
          <path
            d="M 248 92 Q 254 108 238 116"
            fill="none"
            stroke="#c7b071"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 234 185 Q 242 195 252 192"
            fill="none"
            stroke="#c7b071"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
      </defs>

      <g transform="rotate(-7, 250, 250)">
        <g transform="rotate(0, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="272" cy="148" r="20" fill="#a8242e" />
          <polygon points="204,102 222,104 218,118 200,115" fill="#2eb86b" />
          <path d="M 262 84 Q 286 80 288 100 Q 282 106 278 98 Q 270 92 262 92 Z" fill="#c2a36b" />
        </g>

        <g transform="rotate(45, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="226" cy="155" r="20" fill="#ed7485" />
          <polygon points="262,92 278,86 284,100 268,106" fill="#f0ad43" />
          <path d="M 278 138 Q 292 155 274 172 Q 268 158 272 144 Z" fill="#47ba62" />
        </g>

        <g transform="rotate(90, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="232" cy="152" r="20" fill="#e65335" />
          <polygon points="266,94 282,92 284,108 268,110" fill="#76bd43" />
          <path d="M 274 155 Q 288 175 268 186 Q 262 178 268 168 Z" fill="#c9938b" />
        </g>

        <g transform="rotate(135, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="272" cy="152" r="20" fill="#d93b50" />
          <polygon points="210,96 226,90 232,106 216,112" fill="#e66a97" />
          <path d="M 205 142 Q 222 152 214 170 Q 202 162 202 148 Z" fill="#f5d13d" />
        </g>

        <g transform="rotate(180, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="228" cy="152" r="20" fill="#e85835" />
          <polygon points="264,92 280,88 284,104 268,108" fill="#eba444" />
          <path d="M 214 136 Q 230 154 212 172 Q 204 162 210 144 Z" fill="#467326" />
        </g>

        <g transform="rotate(225, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="272" cy="150" r="20" fill="#ed6b7d" />
          <polygon points="262,92 278,86 284,102 268,108" fill="#7a514c" />
          <path d="M 214 138 Q 228 156 210 172 Q 204 160 208 146 Z" fill="#784f4a" />
        </g>

        <g transform="rotate(270, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="230" cy="152" r="20" fill="#d94158" />
          <polygon points="264,92 280,86 286,102 270,108" fill="#eb6e96" />
          <path d="M 212 138 Q 228 156 210 174 Q 202 162 208 146 Z" fill="#41b35d" />
        </g>

        <g transform="rotate(315, 250, 250)">
          <use href="#pizza-base-slice" />
          <circle cx="272" cy="150" r="20" fill="#c75238" />
          <polygon points="206,102 222,96 228,112 212,118" fill="#3a9e8e" />
          <path d="M 260 88 Q 284 82 286 102 Q 278 106 274 98 Q 266 94 260 94 Z" fill="#82564e" />
        </g>

        <path
          d="M 40 280 Q 110 210 125 110 L 185 35 L 250 225 Z"
          fill="#000000"
          opacity="0.11"
          pointerEvents="none"
        />
      </g>
    </svg>
  );
}
