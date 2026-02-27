import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ThemeSwitcher({ currentTheme, onThemeChange, themes }) {
    const [isOpen, setIsOpen] = useState(false);

    // If there's only one theme, we don't need to show the switcher.
    if (!themes || themes.length <= 1) return null;

    return (
        <div className="fixed top-1/2 left-8 -translate-y-1/2 z-40 hidden lg:flex flex-col items-start gap-4">
            {/* Label / Icon */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group"
                aria-label="Switch Theme"
            >
                <Layers className={cn("w-5 h-5 transition-transform", isOpen && "text-accent")} />
                <span className="text-xs uppercase tracking-widest rotate-180 select-none group-hover:text-white" style={{ writingMode: 'vertical-rl' }}>
                    Theme
                </span>
            </button>

            {/* Theme Options */}
            <div
                className={cn(
                    "flex flex-col gap-3 ml-1 transition-all duration-500 ease-out origin-left",
                    isOpen ? "opacity-100 scale-100 translate-x-0" : "opacity-0 scale-95 -translate-x-4 pointer-events-none"
                )}
            >
                {themes.map((theme) => (
                    <button
                        key={theme}
                        onClick={() => {
                            if (currentTheme !== theme) {
                                onThemeChange(theme);
                            }
                            setIsOpen(false);
                        }}
                        className={cn(
                            "text-xs tracking-wider text-left whitespace-nowrap transition-colors pl-2 border-l border-white/10",
                            currentTheme === theme
                                ? "text-accent border-accent font-medium"
                                : "text-white/40 hover:text-white/80 hover:border-white/50"
                        )}
                    >
                        {theme}
                    </button>
                ))}
            </div>
        </div>
    );
}
