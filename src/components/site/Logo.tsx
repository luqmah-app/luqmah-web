export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 lg:gap-3.5">
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-6 w-6 lg:h-[34px] lg:w-[34px]">
        <polygon
          points="41,24 33.24,27.83 36.02,36.02 27.83,33.24 24,41 20.17,33.24 11.98,36.02 14.76,27.83 7,24 14.76,20.17 11.98,11.98 20.17,14.76 24,7 27.83,14.76 36.02,11.98 33.24,20.17"
          className="fill-teal"
        />
        <circle cx="24" cy="24" r="4.5" className="fill-sand" />
      </svg>
      <span className="font-display text-xl leading-none lg:text-[30px] text-ink">Luqmah</span>
      <span lang="ar" dir="rtl" className="font-arabic text-lg leading-none lg:text-[26px] text-teal">
        لقمة
      </span>
    </span>
  );
}
