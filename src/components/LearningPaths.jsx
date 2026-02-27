import React from 'react';
import { Play } from 'lucide-react';

export default function LearningPaths({ config }) {
    const { learningPaths } = config;

    return (
        <section id="learning-paths" className="py-32 px-8 lg:px-24 bg-black relative z-20">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <h2 className="text-4xl md:text-6xl font-light tracking-tight">Featured Learning Paths</h2>
                    <span className="text-accent text-sm font-mono tracking-widest hidden md:block">03</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {learningPaths.map((path, idx) => (
                        <div
                            key={idx}
                            className="group relative cursor-pointer"
                        >
                            <div className="w-full aspect-video bg-zinc-900 border border-white/10 mb-6 overflow-hidden relative">
                                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500 z-10 flex items-center justify-center">
                                    <Play className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 stroke-1" />
                                </div>
                                {path.thumbnail && path.thumbnail !== 'path-1' && (
                                    <img src={path.thumbnail} alt={path.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                            </div>

                            <h3 className="text-xl font-medium text-white/90 group-hover:text-accent transition-colors mb-2">{path.title}</h3>
                            <p className="text-sm text-white/50">{path.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
