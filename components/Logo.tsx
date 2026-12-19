export default function Logo(){
  return (
    <svg className="jalsa-logo" viewBox="0 0 2172 724" role="img" aria-label="Jalsa Garden Weddings & Events">
      <image href="/images/jalsa-transparent.webp" width="2172" height="724"/>
      {/* Recolour the artwork separately so the wordmark stays gold. */}
      <svg className="logo-detail" width="818" height="724" overflow="hidden" aria-hidden="true">
        <image href="/images/jalsa-transparent.webp" width="2172" height="724"/>
      </svg>
      {/* Keep a narrow gold rim around both profiles on dark backgrounds. */}
      <g className="logo-profiles" transform="translate(140 160)" fill="#903d39">
        <path d="M200 171 Q260 166 311 143 L310 170 Q301 179 309 198 L301 205 L297 214 L289 217 Q287 242 268 234 L254 228 L246 240 Q215 220 192 211 Q200 194 200 171Z"/>
        <path d="M366 171 Q349 176 344 200 L343 214 L329 232 L336 237 L335 249 L340 256 L339 267 Q340 276 372 271 Q382 282 383 315 L431 300 L423 282 Q410 291 390 280 Q378 272 394 250 L399 233Z"/>
      </g>
    </svg>
  );
}
