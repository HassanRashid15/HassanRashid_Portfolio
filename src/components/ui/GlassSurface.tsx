import React from 'react';

interface GlassSurfaceProps {
    children?: React.ReactNode;
    className?: string;
    id?: string;
}

const GlassSurface: React.FC<GlassSurfaceProps> = ({ children, className = "", id }) => {
    return (
        <div
            id={id}
            className={`relative overflow-hidden ${className}`}
            style={{
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                background: 'rgba(255, 255, 255, 0.05)',
            }}
        >
            {/* Glossy highlight */}
            <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                style={{ zIndex: 1 }}
            />

            {/* Grain/Frost effect */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative z-10">{children}</div>
        </div>
    );
};

export default GlassSurface;
