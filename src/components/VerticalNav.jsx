import React from 'react';
import { cn } from '../lib/utils';

export default function VerticalNav({ sections, activeSection }) {
    return (
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 items-center">
            {sections.map((section) => (
                <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group relative flex items-center justify-center w-6 h-6"
                    aria-label={`Navigate to ${section.label}`}
                >
                    {/* Dot */}
                    <div
                        className={cn(
                            "rounded-full transition-all duration-300",
                            activeSection === section.id
                                ? "w-2 h-2 bg-accent shadow-[0_0_10px_rgba(249,115,22,0.8)]"
                                : "w-1 h-1 bg-white/30 group-hover:bg-white/60 group-hover:w-1.5 group-hover:h-1.5"
                        )}
                    />

                    {/* Label tooltip */}
                    <div className="absolute right-8 opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all duration-300 text-[10px] uppercase tracking-widest whitespace-nowrap text-white/70">
                        {section.label}
                    </div>
                </a>
            ))}
        </div>
    );
}
