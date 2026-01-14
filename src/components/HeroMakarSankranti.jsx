import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import KiteAnimation from './KiteAnimation';
import { FaSun, FaVolumeUp, FaVolumeMute, FaPlay } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const HeroMakarSankranti = () => {
    const { t } = useLanguage();
    const videoRef = useRef(null);
    const [videoStarted, setVideoStarted] = useState(true);
    const [showContent, setShowContent] = useState(true); // Content always visible in this new mode
    const [isMuted, setIsMuted] = useState(true);

    const handleStart = () => {
        if (videoRef.current) {
            videoRef.current.play();
            videoRef.current.volume = 1;
            setVideoStarted(true);

            // Show content after 3 seconds of "Intro" video
            setTimeout(() => {
                setShowContent(true);
            }, 3000); // Adjust timing as needed
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    useEffect(() => {
        // Automatically show content after a delay since video autoPlays
        const timer = setTimeout(() => {
            setShowContent(true);
        }, 3000); // Adjust timing as needed

        return () => clearTimeout(timer);
    }, []); // Run once on mount

    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden text-center p-4 bg-black">

            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    ref={videoRef}
                    className="w-full h-full object-cover opacity-60"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src="/assets/makr_sankranti.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                {/* Dark Overlay for text readability */}
                <div className="absolute inset-0 bg-black/60"></div>
            </div>



            <AnimatePresence>
                {showContent && (
                    <>
                        {/* Audio Control */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute top-24 right-4 z-40 bg-white/10 backdrop-blur text-white p-3 rounded-full hover:bg-white/20"
                            onClick={toggleMute}
                        >
                            {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                        </motion.button>

                        {/* Stars Animation (Overlay on video) */}
                        {[...Array(30)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute bg-white rounded-full opacity-0 pointer-events-none"
                                style={{
                                    width: Math.random() * 3 + 1,
                                    height: Math.random() * 3 + 1,
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    zIndex: 1
                                }}
                                animate={{ opacity: [0, 0.6, 0] }}
                                transition={{
                                    duration: Math.random() * 3 + 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2
                                }}
                            />
                        ))}

                        {/* Glowing Moon/Sun Hybrid */}
                        <motion.div
                            className="absolute top-10 right-10 md:right-32 opacity-90 mix-blend-screen z-10"
                            initial={{ opacity: 0, y: -50 }}
                            animate={{
                                opacity: 0.9, y: 0,
                                scale: [1, 1.05, 1],
                                filter: ["drop-shadow(0 0 20px rgba(255, 215, 0, 0.4))", "drop-shadow(0 0 40px rgba(255, 215, 0, 0.8))", "drop-shadow(0 0 20px rgba(255, 215, 0, 0.4))"]
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-40"></div>
                                <FaSun size={100} className="text-yellow-400" />
                            </div>
                        </motion.div>

                        {/* Neon/Glowing Kites */}
                        <KiteAnimation className="top-20 left-10 md:left-1/4 scale-75 z-20" color="#FF5F1F" delay={0} />
                        <KiteAnimation className="top-40 right-10 md:right-1/5 scale-100 z-20" color="#FF00FF" delay={2} />
                        <KiteAnimation className="top-10 left-1/2 scale-50 z-20" color="#00FFFF" delay={4} />

                        {/* Main Content */}
                        <motion.div
                            className="z-30 bg-black/40 backdrop-blur-md p-10 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(255,165,0,0.1)] max-w-3xl relative overflow-hidden group"
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                        >
                            {/* Shine Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                            <motion.h1
                                className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mb-6 font-marathi drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] leading-tight py-4"
                            >
                                {t.hero.title}
                            </motion.h1>

                            <motion.h2
                                className="text-2xl md:text-3xl text-gray-200 font-marathi mb-10 tracking-wide"
                            >
                                {t.hero.subtitle}
                            </motion.h2>

                            <motion.button
                                className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-10 py-4 rounded-full text-xl font-bold font-marathi shadow-[0_0_20px_rgba(255,100,0,0.4)] hover:shadow-[0_0_40px_rgba(255,100,0,0.6)] border border-orange-400/50"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => document.getElementById('greeting-section').scrollIntoView({ behavior: 'smooth' })}
                            >
                                {t.hero.cta}
                            </motion.button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section >
    );
};

export default HeroMakarSankranti;
