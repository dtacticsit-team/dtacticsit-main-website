import brandMark from "@/assets/Glossy Multicolor Ribbon D Logo (1).png";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <img
        src={brandMark}
        alt=""
        aria-hidden="true"
        className={compact ? "h-9 w-9 object-contain" : "h-10 w-10 sm:h-11 sm:w-11 object-contain"}
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.05rem] font-normal tracking-[0.025em] text-[#A10F48] sm:text-[1.15rem]">
          D&apos;TACTICS
        </span>
        <span className="mt-1 font-serif text-[0.47rem] tracking-[0.015em] text-[#101A45] sm:text-[0.5rem]">
          Information Technologies
        </span>
      </span>
    </span>
  );
}
