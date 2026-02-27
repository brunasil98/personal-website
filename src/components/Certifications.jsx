import React from 'react';

export default function Certifications({ config }) {
    const { certifications } = config;

    return (
        <section id="certifications" className="py-32 px-8 lg:px-24 bg-zinc-950 relative z-20">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-16">
                    <h2 className="text-accent text-sm font-mono tracking-widest uppercase">
            /* Certifications & Education */
                    </h2>
                    <div className="h-[1px] bg-white/10 flex-grow" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, idx) => (
                        <div
                            key={idx}
                            className={`p-6 md:p-10 border border-white/5 bg-black hover:bg-zinc-900 transition-colors flex flex-col sm:flex-row gap-6 sm:items-center ${idx === 0 ? 'md:col-span-2 bg-gradient-to-r from-zinc-900 to-black' : ''
                                }`}
                        >
                            <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 shrink-0 flex items-center justify-center overflow-hidden">
                                {cert.image && cert.image !== '/placeholder.png' ? (
                                    <img src={cert.image} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl font-light text-white/20">{cert.title.charAt(0)}</span>
                                )}
                            </div>
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-[10px] font-mono tracking-widest text-accent uppercase">{cert.year}</span>
                                    <span className="w-4 h-[1px] bg-white/20" />
                                    <span className="text-[10px] uppercase tracking-widest text-white/40">{cert.issuer}</span>
                                </div>
                                <h3 className="text-2xl font-light mb-1">{cert.title}</h3>
                                <p className="text-sm text-white/60">{cert.outcome}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
