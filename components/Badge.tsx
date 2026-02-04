interface BadgeProps {
  children: React.ReactNode;
  variant?: "question" | "time" | "highlight";
  className?: string;
}

export default function Badge({ children, variant = "question", className = "" }: BadgeProps) {
  const base = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium";
  const variants = {
    question:
      "bg-indigo-500/90 text-white font-semibold",
    time:
      "bg-white/25 text-white/95 backdrop-blur-sm",
    highlight:
      "bg-amber-400/90 text-gray-900 font-semibold",
  };
  return (
    <span className={`${base} ${variants[variant]} ${className}`} role="status">
      {children}
    </span>
  );
}
