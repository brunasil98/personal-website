import React from 'react';

export default function About({ config }) {
    const { about } = config;

    return (
        <section id="about" className="py-32 px-8 lg:px-24 bg-black relative z-20">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-4 mb-16">
                    <h2 className="text-accent text-sm font-mono tracking-widest uppercase">
            /* About */
                    </h2>
                    <div className="h-[1px] bg-white/10 flex-grow" />
                </div>

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                    <div className="lg:w-1/2">
                        <h3 className="text-3xl md:text-5xl font-light leading-tight mb-8">
                            {about.slogan}
                        </h3>
                        <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light mb-12">
                            {about.bio}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href={about.cta1.link} className="px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors duration-300">
                                {about.cta1.label}
                            </a>
                            <a href={about.cta2.link} className="px-8 py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:border-white transition-colors duration-300">
                                {about.cta2.label}
                            </a>
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex flex-col justify-center bg-zinc-950/50 p-8 lg:p-12 border border-white/5 rounded-sm">
                        <h4 className="text-sm font-mono text-white/40 mb-8 uppercase tracking-widest">Key Impact</h4>
                        <ul className="space-y-8">
                            {about.impactBullets.map((bullet, idx) => (
                                <li key={idx} className="flex gap-6 items-start">
                                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                                    <p className="text-white/80 text-lg md:text-xl font-light leading-snug">{bullet}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
