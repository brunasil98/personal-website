import React from 'react';
import { Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer({ config }) {
    const { socialLinks } = config;

    return (
        <footer id="contact" className="bg-black py-24 px-8 border-t border-white/5 relative z-20 text-center flex flex-col items-center">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase mb-12">
                Bruna Gonçalves
            </h2>

            <div className="flex flex-wrap justify-center gap-8 mb-16 text-xs font-mono tracking-widest uppercase text-white/50">
                <a href="#about" className="hover:text-accent transition-colors">About</a>
                <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
                <a href="#learning-paths" className="hover:text-accent transition-colors">Learning</a>
                <a href="#certifications" className="hover:text-accent transition-colors">Credentials</a>
            </div>

            <div className="flex gap-6 mb-16">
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
                            className="p-4 rounded-full border border-white/10 text-white/40 hover:text-accent hover:border-accent hover:-translate-y-1 transition-all duration-300"
                            aria-label={social.platform}
                        >
                            <Icon className="w-5 h-5" />
                        </a>
                    );
                })}
            </div>

            <p className="text-[10px] tracking-widest uppercase text-white/30">
                &copy; {new Date().getFullYear()} Bruna Gonçalves. All rights reserved.
            </p>
        </footer>
    );
}
