export function BrandLogoMark({
  size = 38,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="108" fill="#0D0D0D" />
      <path
        d="M124 344C90 278 108 188 176 138C204 118 236 108 268 108"
        stroke="#00E5C3"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M388 170C424 236 404 330 336 378C304 400 268 410 232 406"
        stroke="#FFE500"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <polygon
        points="256,66 118,424 202,424 282,196 256,66"
        fill="#3B5BFF"
        stroke="#0D0D0D"
        strokeWidth="14"
        strokeLinejoin="round"
      />
      <polygon
        points="256,66 286,196 346,424 416,424 294,66"
        fill="#FF4D8D"
        stroke="#0D0D0D"
        strokeWidth="14"
        strokeLinejoin="round"
      />
      <path
        d="M174 306H256C292 306 306 276 318 242C325 224 338 216 360 216"
        stroke="#0D0D0D"
        strokeWidth="34"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M174 306H256C292 306 306 276 318 242C325 224 338 216 360 216"
        stroke="#C6FF00"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M256 306V380" stroke="#0D0D0D" strokeWidth="34" strokeLinecap="round" />
      <path d="M256 306V380" stroke="#C6FF00" strokeWidth="18" strokeLinecap="round" />
      <circle cx="174" cy="306" r="24" fill="#FFE500" stroke="#0D0D0D" strokeWidth="10" />
      <circle cx="174" cy="306" r="7" fill="#0D0D0D" />
      <circle cx="360" cy="216" r="26" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="10" />
      <circle cx="360" cy="216" r="8" fill="#0D0D0D" />
      <circle cx="256" cy="380" r="24" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="10" />
      <circle cx="256" cy="380" r="7" fill="#0D0D0D" />
      <path
        d="M268 48L244 106H268L252 154L296 92H270L288 48Z"
        fill="#FFE500"
        stroke="#0D0D0D"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <path
        d="M114 118L122 140L144 148L122 156L114 178L106 156L84 148L106 140Z"
        fill="#C6FF00"
        stroke="#0D0D0D"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
