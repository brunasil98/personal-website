import React, { useEffect, useState, useRef } from 'react';
import { Twitter, Instagram, Youtube } from 'lucide-react';
import { cn } from '../lib/utils';

export default function HeroParallax({ config, setProgress }) {
    const { heroBackground, hero } = config;
    const socialLinks = config.socialLinks || [];
    const [frames, setFrames] = useState([]);
    const [activeFrame, setActiveFrame] = useState(1);
    const containerRef = useRef(null);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const totalFrames = heroBackground.frameCount;
        const loadedFrames = new Array(totalFrames + 1);

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const paddedIndex = i.toString().padStart(3, '0');
            const url = heroBackground.frameUrlPattern.replace('{n}', paddedIndex);

            // Function to handle both load and error by incrementing count
            const handleLoad = () => {
                loadedCount++;
                loadedFrames[i] = url;
                setProgress(Math.floor((loadedCount / totalFrames) * 100));

                if (loadedCount === totalFrames) {
                    setFrames(loadedFrames);
                }
            };

            img.onload = handleLoad;
            img.onerror = handleLoad; // Don't block loading if one frame fails
            img.src = url;
        }
    }, [heroBackground, setProgress]);

    // Scroll handler for parallax sequence
    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current || frames.length === 0) return;

            const { top, height } = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate how far we've scrolled inside the container
            // top is 0 when container reaches top of viewport
            const scrollY = -top;
            const maxScroll = height - windowHeight;

            if (scrollY < 0) {
                setActiveFrame(1);
                return;
            }
            if (scrollY > maxScroll) {
                setActiveFrame(heroBackground.frameCount);
                return;
            }

            let scrollFraction = scrollY / maxScroll;
            const frameIndex = Math.floor(scrollFraction * (heroBackground.frameCount - 1)) + 1;
            setActiveFrame(frameIndex);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // init
        return () => window.removeEventListener('scroll', handleScroll);
    }, [frames, heroBackground.frameCount]);

    return (
        <section ref={containerRef} id="hero" className="relative h-[300vh] bg-black">
            {/* Sticky Container for the visual content */}
            <div className="sticky top-0 h-screen w-full overflow-hidden rounded-b-[3rem] shadow-2xl shadow-black/50 bg-black">

                {/* Background Frames */}
                {frames.length > 0 && Array.from({ length: heroBackground.frameCount }).map((_, i) => {
                    const index = i + 1;
                    const isActive = index === activeFrame;
                    // Simple optimization: only render images that are relatively close to the active frame
                    // to avoid 120 DOM nodes if it causes performance issues, but opacity 0 is usually fine.
                    if (Math.abs(index - activeFrame) > 3 && !isActive) return null;

                    return (
                        <img
                            key={index}
                            src={frames[index]}
                            alt=""
                            className={cn(
                                "absolute inset-0 w-full h-full object-cover transition-opacity duration-75 ease-out",
                                isActive ? "opacity-100" : "opacity-0"
                            )}
                        />
                    );
                })}

                {/* Overlay Gradients for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-black/80 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 p-10" />

                {/* Content Container */}
                <div className="absolute inset-0 z-20 flex flex-col justify-between pt-24 pb-12 px-8 lg:px-24">

                    <div className="flex flex-col lg:flex-row justify-between w-full h-full mt-10">
                        {/* Left Identity Block */}
                        <div className="flex flex-col justify-center lg:w-1/2">
                            <p className="text-accent text-sm md:text-base font-medium tracking-widest uppercase mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                                {hero.introLine}
                            </p>
                            <h1 className="text-6xl md:text-8xl lg:text-[11rem] font-bold leading-[0.85] tracking-tighter mb-12 uppercase drop-shadow-xl">
                                <span className="block text-white opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>{hero.titleLine1}</span>
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>{hero.titleLine2}</span>
                            </h1>

                            {/* Highlights Row */}
                            <div className="hidden md:flex flex-wrap gap-8 mt-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
                                {hero.highlights.map((item) => (
                                    <div key={item.id} className="flex flex-col gap-2">
                                        <span className="text-xs text-accent font-mono tracking-wider">{item.id}</span>
                                        <span className="text-sm font-medium text-white/80 max-w-[120px] leading-snug">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Value Proposition Block */}
                        <div className="flex flex-col justify-center lg:w-1/3 lg:text-right mt-16 md:mt-24 lg:mt-0 opacity-0 animate-fade-in" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-white mb-6 leading-tight drop-shadow-md">
                                {hero.subHeadline}
                            </h2>
                            <p className="text-white/60 text-base md:text-lg leading-relaxed ml-auto max-w-sm">
                                {hero.paragraph}
                            </p>
                        </div>
                    </div>

                    {/* Bottom Social Icons */}
                    <div className="flex justify-center items-center gap-10 mt-auto opacity-0 animate-fade-in" style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}>
                        {socialLinks.map((social) => {
                            const Icon = social.icon === 'youtube' ? Youtube
                                : social.icon === 'instagram' ? Instagram
                                    : Twitter;
                            return (
                                <a
                                    key={social.platform}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/30 hover:text-accent hover:scale-110 transition-all duration-300"
                                    aria-label={social.platform}
                                >
                                    <Icon className="w-6 h-6" />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
