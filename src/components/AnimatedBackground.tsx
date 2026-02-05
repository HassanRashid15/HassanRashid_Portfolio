import { useRef } from "react";

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large continuously moving blobs - reduced for mobile */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-primary/30 rounded-full blur-[100px] md:blur-[120px] animate-blob-drift-1" />
      <div className="absolute top-[30%] right-[-10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-accent/25 rounded-full blur-[80px] md:blur-[100px] animate-blob-drift-2" />
      <div className="absolute bottom-[10%] left-[10%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-primary/25 rounded-full blur-[90px] md:blur-[110px] animate-blob-drift-3" />
      
      {/* Corner gradients */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-gradient-to-bl from-primary/15 to-transparent blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-gradient-to-tr from-accent/12 to-transparent blur-[100px]" />
    </div>
  );
}
