import { cn } from "@/lib/cn";

/** Phone frame with a blank screen, drawn in CSS (252 × 528 in the design). Pass a position class (relative/absolute). */
export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-[528px] w-[252px] rounded-[46px] border-[7px] border-black bg-white shadow-[0_0_0_2px_#d6d6d6]",
        className,
      )}
    >
      <span className="absolute top-[14px] left-1/2 h-[22px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
      <span className="absolute top-[96px] -left-[11px] h-[26px] w-[3px] rounded-l bg-[#cfcfcf]" />
      <span className="absolute top-[140px] -left-[11px] h-[46px] w-[3px] rounded-l bg-[#cfcfcf]" />
      <span className="absolute top-[196px] -left-[11px] h-[46px] w-[3px] rounded-l bg-[#cfcfcf]" />
      <span className="absolute top-[150px] -right-[11px] h-[70px] w-[3px] rounded-r bg-[#cfcfcf]" />
    </div>
  );
}
