interface CodeBlockProps {
  children: React.ReactNode;
  className?: string;
}

export default function CodeBlock({ children, className = "" }: CodeBlockProps) {
  return (
    <pre
      className={`font-mono text-sm sm:text-base bg-gray-900/90 text-gray-100 rounded-lg p-4 md:p-5 overflow-x-auto border border-white/10 ${className}`}
      role="region"
      aria-label="Code or formula block"
    >
      <code className="block">{children}</code>
    </pre>
  );
}
