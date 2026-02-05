 import { useEffect, useRef } from "react";

export function AnimatedBackground() {
   const containerRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const handleScroll = () => {
       if (!containerRef.current) return;
       const scrollY = window.scrollY;
       const blobs = containerRef.current.querySelectorAll('.parallax-blob');
       blobs.forEach((blob, i) => {
         const speed = 0.05 + (i * 0.02);
         (blob as HTMLElement).style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
       });
     };
     window.addEventListener('scroll', handleScroll, { passive: true });
     return () => window.removeEventListener('scroll', handleScroll);
   }, []);

  return (
     <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
       {/* Large blobs with CSS animations */}
       <div className="parallax-blob absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary/35 rounded-full blur-[120px] animate-blob-1" />
       <div className="parallax-blob absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-accent/30 rounded-full blur-[100px] animate-blob-2" />
       <div className="parallax-blob absolute bottom-[-5%] left-[20%] w-[550px] h-[550px] bg-primary/30 rounded-full blur-[110px] animate-blob-3" />
       <div className="parallax-blob absolute top-[40%] left-[50%] w-[450px] h-[450px] bg-accent/25 rounded-full blur-[90px] animate-blob-4" />
       
       {/* Medium wandering blobs */}
       <div className="absolute top-[10%] left-[40%] w-[350px] h-[350px] bg-primary/28 rounded-full blur-[80px] animate-blob-5" />
       <div className="absolute top-[60%] right-[15%] w-[380px] h-[380px] bg-accent/25 rounded-full blur-[85px] animate-blob-6" />
       <div className="absolute bottom-[30%] left-[5%] w-[320px] h-[320px] bg-primary/22 rounded-full blur-[75px] animate-blob-7" />
       <div className="absolute top-[75%] left-[60%] w-[300px] h-[300px] bg-accent/28 rounded-full blur-[70px] animate-blob-8" />
       
       {/* Small vibrant orbs */}
       <div className="absolute top-[15%] left-[70%] w-[200px] h-[200px] bg-primary/40 rounded-full blur-[50px] animate-orb-1" />
       <div className="absolute top-[50%] left-[10%] w-[180px] h-[180px] bg-accent/35 rounded-full blur-[45px] animate-orb-2" />
       <div className="absolute top-[80%] left-[35%] w-[220px] h-[220px] bg-primary/38 rounded-full blur-[55px] animate-orb-3" />
       <div className="absolute top-[35%] right-[25%] w-[160px] h-[160px] bg-accent/40 rounded-full blur-[40px] animate-orb-4" />
       
       {/* Glow points */}
       <div className="absolute top-[25%] left-[55%] w-16 h-16 bg-primary/60 rounded-full blur-xl animate-glow-1" />
       <div className="absolute top-[65%] left-[80%] w-12 h-12 bg-accent/55 rounded-full blur-lg animate-glow-2" />
       <div className="absolute top-[45%] left-[20%] w-14 h-14 bg-primary/50 rounded-full blur-xl animate-glow-3" />
       <div className="absolute top-[85%] left-[45%] w-10 h-10 bg-accent/60 rounded-full blur-lg animate-glow-4" />
       
       {/* Corner gradients */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-primary/20 to-transparent blur-[120px]" />
       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-accent/18 to-transparent blur-[120px]" />
    </div>
  );
}
