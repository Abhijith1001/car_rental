/**
 * Buttons. Colour and size are separate so a size never has to be overridden
 * (`cn` only joins classes; two heights in one class list would fight).
 * `btn.*` are the default medium size; use `button(variant, size)` for others.
 */
const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,translate] duration-300 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

const tones = {
  primary:
    "bg-primary text-white shadow-[0_8px_20px_-10px_rgba(43,89,255,0.8)] hover:bg-primary-dark hover:shadow-[0_14px_28px_-12px_rgba(43,89,255,0.85)]",
  dark: "bg-ink text-white hover:bg-ink-2",
  outline: "border border-line bg-white text-ink hover:border-ink/30 hover:bg-surface",
  light: "bg-white text-ink hover:bg-white/90",
  ghostLight: "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
};

const sizes = {
  sm: "h-11 px-5 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
};

export function button(tone: keyof typeof tones = "primary", size: keyof typeof sizes = "md") {
  return `${base} ${sizes[size]} ${tones[tone]}`;
}

export const btn = {
  primary: button("primary"),
  dark: button("dark"),
  outline: button("outline"),
  light: button("light"),
  ghostLight: button("ghostLight"),
};

/** Phones: a swipeable row that bleeds to the screen edges. md and up: a grid (add the column classes). */
export const mobileRail =
  "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:gap-6";
/** Width of one item in `mobileRail` (the next one peeks in). */
export const mobileRailItem = "w-[84%] shrink-0 snap-start sm:w-[60%] md:w-auto";

/** Arrow that nudges right when its button is hovered. */
export const btnArrow = "transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5";

/** Form field base (inputs, selects, textareas). */
export const field =
  "w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink placeholder:text-muted transition-[border-color,box-shadow] outline-none hover:border-ink/25 focus:border-primary focus:shadow-[0_0_0_4px_rgba(43,89,255,0.12)] aria-invalid:border-danger aria-invalid:focus:shadow-[0_0_0_4px_rgba(217,45,32,0.12)]";
