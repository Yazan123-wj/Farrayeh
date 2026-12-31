/**
 * Blue corner brackets that show from behind photos beside text.
 * Place inside a `relative isolate` wrapper that does not clip overflow.
 */
export function CornerFrame() {
  return (
    <div
      className="pointer-events-none absolute -inset-3 -z-10 md:-inset-5"
      aria-hidden
    >
      <span className="absolute left-0 top-0 h-[33%] w-[38%] border-l-[17px] border-t-[17px] border-accent md:border-l-[30px] md:border-t-[30px]" />
      <span className="absolute bottom-0 right-0 h-[33%] w-[38%] border-b-[17px] border-r-[17px] border-accent md:border-b-[30px] md:border-r-[30px]" />
    </div>
  );
}
