import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectsGrid({ config }) {
    const { projects } = config;

    return (
        <section id="projects" className="py-32 px-8 lg:px-24 bg-zinc-950 relative z-20">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-light tracking-tight">Featured Projects</h2>
                    <span className="text-accent text-sm font-mono tracking-widest hidden md:block">02</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            className="group relative bg-black border border-white/5 p-8 lg:p-12 hover:border-accent/40 transition-all duration-500 overflow-hidden"
                        >
                            {/* Top Meta */}
                            <div className="flex justify-between items-start mb-16">
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] md:text-xs font-mono tracking-wider text-white/60 bg-white/5 px-2.5 py-1 rounded-sm">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <span className="text-white/10 font-light text-2xl group-hover:text-accent transition-colors duration-500">
                                    0{idx + 1}
                                </span>
                            </div>

                            {/* Content */}
                            <h3 className="text-3xl md:text-4xl font-light mb-6 transition-colors group-hover:text-white text-white/90">{project.title}</h3>
                            <p className="text-white/50 text-base md:text-lg mb-16 max-w-md leading-relaxed">{project.description}</p>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-6 mt-auto border-t border-white/5 pt-6">
                                {project.buttons.map((btn, bIdx) => (
                                    <a
                                        key={bIdx}
                                        href={btn.url}
                                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/60 hover:text-accent transition-colors"
                                    >
                                        {btn.label} <ArrowUpRight className="w-3 h-3" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
