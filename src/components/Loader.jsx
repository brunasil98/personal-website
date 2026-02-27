import React from 'react';

export default function Loader({ progress }) {
    const isLoaded = progress >= 100;

    return (
        <div
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
        >
            {/* Brand mark */}
            <div className="mb-8 text-2xl font-light tracking-[0.2em] text-white/80 uppercase">
                Bruna Gonçalves
            </div>

            {/* Progress Bar Container */}
            <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
                {/* Fill */}
                <div
                    className="absolute top-0 left-0 h-full bg-accent transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Percentage */}
            <div className="mt-4 text-xs tracking-widest text-white/50">{Math.floor(progress)}%</div>
        </div>
    );
}
