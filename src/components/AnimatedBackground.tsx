export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Primary large blobs - continuous infinite movement */}
      <div className="absolute w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-primary/40 rounded-full blur-[120px] md:blur-[150px] animate-blob-wander-1" />
      <div className="absolute w-[450px] md:w-[700px] h-[450px] md:h-[700px] bg-accent/35 rounded-full blur-[100px] md:blur-[130px] animate-blob-wander-2" />
      <div className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-primary/35 rounded-full blur-[110px] md:blur-[140px] animate-blob-wander-3" />
      
      {/* Secondary orbiting blobs */}
      <div className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-accent/30 rounded-full blur-[80px] md:blur-[100px] animate-blob-orbit-1" />
      <div className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-primary/30 rounded-full blur-[70px] md:blur-[90px] animate-blob-orbit-2" />
      
      {/* Pulsing glow points */}
      <div className="absolute top-1/4 left-1/4 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-primary/50 rounded-full blur-[60px] md:blur-[80px] animate-glow-pulse-1" />
      <div className="absolute bottom-1/3 right-1/4 w-[180px] md:w-[280px] h-[180px] md:h-[280px] bg-accent/45 rounded-full blur-[50px] md:blur-[70px] animate-glow-pulse-2" />
      
      {/* Corner gradients - static */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-gradient-to-bl from-primary/20 to-transparent blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-gradient-to-tr from-accent/18 to-transparent blur-[100px]" />
    </div>
  );
}
