import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Linear Algebra Exam Quick Guide",
  description: "Fast-Track Methods for Tomorrow's Makeup Exam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
