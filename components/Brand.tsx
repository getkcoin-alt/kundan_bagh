import { business } from "@/config/business";

export function Brand({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return <img className={`brand-image ${className}`} src={business.logo.src} alt={business.logo.alt} width={1280} height={854} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
}

export function Botanical({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 420 620" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M72 604C147 507 126 383 223 266S303 94 316 24" />
      <path d="M137 486C62 453 53 395 42 341M173 365C246 366 300 325 340 270M222 267C158 245 124 195 124 142M276 169C327 164 359 125 378 83M299 110C245 93 232 63 228 29" />
      <path d="M123 518C91 524 61 503 54 473C91 471 116 485 123 518ZM141 460C170 458 192 431 191 401C160 405 141 427 141 460ZM157 405C122 405 94 378 89 346C124 352 151 374 157 405ZM187 339C216 324 229 290 219 263C190 282 180 311 187 339ZM231 255C205 223 205 192 222 169C245 197 247 229 231 255ZM272 180C250 149 256 116 276 99C292 130 290 158 272 180ZM302 104C326 86 336 58 324 35C302 52 293 78 302 104Z" />
      <path d="M92 430C58 432 30 412 22 386C52 384 79 400 92 430ZM64 389C88 369 91 343 81 320C57 339 51 365 64 389ZM132 178C105 176 81 158 78 134C105 135 126 151 132 178ZM169 227C179 199 169 174 148 161C138 189 146 213 169 227ZM282 344C288 316 276 293 254 284C246 312 256 334 282 344ZM316 304C345 302 365 283 368 259C338 261 321 278 316 304ZM350 127C327 117 316 95 320 74C344 83 355 105 350 127ZM365 105C389 102 405 86 408 65C383 68 368 83 365 105ZM258 83C264 59 252 39 234 32" />
    </g>
    <g fill="currentColor" fillOpacity=".12">
      <path d="M123 518C91 524 61 503 54 473C91 471 116 485 123 518Z"/><path d="M157 405C122 405 94 378 89 346C124 352 151 374 157 405Z"/><path d="M272 180C250 149 256 116 276 99C292 130 290 158 272 180Z"/><path d="M316 304C345 302 365 283 368 259C338 261 321 278 316 304Z"/>
    </g>
    <g transform="translate(178 278)" fill="#ae4767" fillOpacity=".82" stroke="#d18698" strokeWidth=".6">
      <path d="M0 0C-30-6-45-28-30-45C-8-44 1-24 0 0Z"/><path d="M0 0C1-32 18-47 34-35C40-12 23-1 0 0Z"/><path d="M0 0C32-5 48 12 37 30C17 38 3 24 0 0Z"/><path d="M0 0C12 28 1 48-18 42C-33 26-22 7 0 0Z"/><path d="M0 0C-27 18-48 8-44-10C-29-25-11-18 0 0Z"/><circle r="4" fill="#d5b675"/>
    </g>
    <g transform="translate(336 164) scale(.65)" fill="#ae4767" fillOpacity=".85"><path d="M0 0C-30-6-45-28-30-45C-8-44 1-24 0 0Z"/><path d="M0 0C1-32 18-47 34-35C40-12 23-1 0 0Z"/><path d="M0 0C32-5 48 12 37 30C17 38 3 24 0 0Z"/><path d="M0 0C12 28 1 48-18 42C-33 26-22 7 0 0Z"/><path d="M0 0C-27 18-48 8-44-10C-29-25-11-18 0 0Z"/><circle r="4" fill="#d5b675"/></g>
  </svg>;
}

export function Ornament() {
  return <span className="ornament" aria-hidden="true"><span/><svg viewBox="0 0 36 36"><path d="M18 3C8 13 11 19 18 28C25 19 28 13 18 3ZM18 28C12 20 5 20 3 21C6 29 12 31 18 28ZM18 28C24 20 31 20 33 21C30 29 24 31 18 28Z" fill="currentColor"/><path d="M18 27V34" stroke="currentColor"/></svg><span/></span>;
}
