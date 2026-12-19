export function MelodyLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-6 items-end gap-[3px]" aria-hidden>
        <span className="h-2.5 w-[3px] rounded-full bg-[#f5b400]" />
        <span className="h-4 w-[3px] rounded-full bg-[#f5b400]" />
        <span className="h-6 w-[3px] rounded-full bg-[#f5b400]" />
        <span className="h-3.5 w-[3px] rounded-full bg-[#f5b400]" />
      </span>
      <span className="text-[1.35rem] font-bold tracking-tight text-[#1c1c1c]">
        Melody
      </span>
    </div>
  );
}
