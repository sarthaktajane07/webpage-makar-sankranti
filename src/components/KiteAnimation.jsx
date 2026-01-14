import React from 'react';
import { motion } from 'framer-motion';

const KiteAnimation = ({ className, delay = 0, color = "#FF6B6B" }) => {
    return (
        <motion.div
            className={`absolute ${className} pointer-events-none z-0`}
            initial={{ y: 100, x: -100, opacity: 0 }}
            animate={{
                y: [0, -20, 0],
                x: [0, 10, 0], // subtle swaying
                opacity: 1,
                rotate: [0, 5, -5, 0],
            }}
            transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: delay,
                ease: "easeInOut"
            }}
        >
            {/* Simple SVG Kite */}
            <svg
                width="80"
                height="120"
                viewBox="0 0 50 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: "drop-shadow(4px 10px 10px rgba(0,0,0,0.1))" }}
            >
                <path d="M25 0L50 35L25 60L0 35L25 0Z" fill={color} />
                <path d="M25 60L25 35" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
                <path d="M25 60L20 75M25 60L30 75" stroke={color} strokeWidth="2" />
                {/* Thread */}
                <motion.path
                    d="M25 60 C 25 70, 20 80, 25 90"
                    stroke="white"
                    fill="transparent"
                    strokeWidth="1"
                    animate={{ d: ["M25 60 C 25 70, 20 80, 25 90", "M25 60 C 30 70, 25 80, 20 90"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
                />
            </svg>
        </motion.div>
    );
};

export default KiteAnimation;
