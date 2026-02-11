import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../constants/data';

export default function MainSection() {
    const { groom, bride, wedding, venue, mainVideo } = WEDDING_DATA;
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        // Attempt to play video on mount
        if (videoRef.current) {
            videoRef.current.play().catch(() => {
                // Auto-play failed (likely due to sound), enusre muted
                if (videoRef.current) {
                    videoRef.current.muted = true;
                    setIsMuted(true);
                    videoRef.current.play();
                }
            });
        }
    }, []);

    const toggleSound = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };

    return (
        <section className="relative w-full h-screen overflow-hidden bg-ivory">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    ref={videoRef}
                    src={mainVideo}
                    className="w-full h-full object-cover opacity-95"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                />
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Sound Toggle Button */}
            <button
                onClick={toggleSound}
                className="absolute top-4 right-4 z-50 p-3 bg-black/30 backdrop-blur-sm rounded-full text-white hover:bg-black/50 transition-colors"
            >
                {isMuted ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                        <path d="M9 9v6a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
                        <path d="M17 16.95A7 7 0 0 1 5 12.05m14-.34V10"></path>
                    </svg>
                ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                )}
            </button>

            {/* Modern Magazine Layout Overlay */}
            <div className="relative z-10 w-full h-full flex flex-col justify-between p-8 pb-12">
                {/* Top: Date & Time - Vertical Layout */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="flex justify-between items-start"
                >
                    <div className="flex flex-col text-white/90 font-display tracking-widest text-lg leading-none gap-2">
                        <span>{wedding.calendar.year}</span>
                        <span>0{wedding.calendar.month} / {weddingDate(wedding.dateISO)}</span>
                    </div>
                    <div className="writing-vertical-rl text-white/90 text-xs tracking-[0.3em] font-light opacity-80 h-24 border-r border-white/30 pr-3">
                        WEDDING DAY
                    </div>
                </motion.div>

                {/* Bottom: Names - Big & Bold */}
                <div className="text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="mb-8"
                    >
                        <p className="text-sm tracking-[0.3em] mb-4 opacity-80 pl-1">WE ARE GETTING MARRIED</p>
                        <h1 className="font-display text-6xl leading-[0.9] text-ivory mix-blend-overlay opacity-90">
                            {groom.firstName}
                            <br />
                            <span className="text-5xl opacity-70">&</span> {bride.firstName}
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.2 }}
                        className="w-full flex justify-between items-end border-t border-white/30 pt-4"
                    >
                        <div className="text-xs tracking-wider opacity-80 font-light">
                            {venue.name}
                            <br />
                            {venue.hall}
                        </div>
                        <div className="animate-bounce">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="opacity-70">
                                <path d="M7 13l5 5 5-5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function weddingDate(iso: string) {
    const d = new Date(iso);
    return d.getDate();
}
