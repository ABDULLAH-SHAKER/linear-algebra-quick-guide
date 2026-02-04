export default function Header() {
  return (
    <header className="text-center mb-10 md:mb-14">
      <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white/20 backdrop-blur-sm mb-4 md:mb-6 shadow-lg">
        <svg
          className="w-6 h-6 md:w-7 md:h-7 text-amber-300"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </div>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-2 md:mb-3">
        Linear Algebra Exam Quick Guide
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-xl mx-auto">
        Fast-Track Methods for Tomorrow&apos;s Makeup Exam
      </p>
    </header>
  );
}
