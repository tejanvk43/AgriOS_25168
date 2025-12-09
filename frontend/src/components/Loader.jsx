import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ isLoading }) => {
    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F0FDFA] dark:bg-[#0F172A] backdrop-blur-3xl"
                >
                    <div className="relative w-32 h-32">
                        {/* Leaf SVG Definition for Clip Path */}
                        {/* Using a sharper, more well-defined leaf path */}
                        <svg width="0" height="0">
                            <defs>
                                <clipPath id="leafClip">
                                    <path
                                        transform="rotate(180 64 64)"
                                        d="M64 0C64 0 16 48 16 80C16 106.5 37.5 128 64 128C90.5 128 112 106.5 112 80C112 48 64 0 64 0ZM64 112C64 112 64 24 64 24"
                                    />
                                </clipPath>
                            </defs>
                        </svg>

                        {/* Visual Container */}
                        <div className="relative w-full h-full drop-shadow-2xl shadow-emerald-500/30">
                            {/* Background Outline */}
                            <svg viewBox="0 0 128 128" className="w-full h-full absolute inset-0 z-10">
                                <path
                                    transform="rotate(180 64 64)"
                                    d="M64 0C64 0 16 48 16 80C16 106.5 37.5 128 64 128C90.5 128 112 106.5 112 80C112 48 64 0 64 0Z"
                                    fill="none"
                                    stroke="#10B981"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="opacity-40"
                                />
                                {/* Central Vein Detail */}
                                <path
                                    transform="rotate(180 64 64)"
                                    d="M64 110L64 30"
                                    stroke="#10B981"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    className="opacity-40"
                                />
                            </svg>

                            {/* Masked Filling Container */}
                            <div
                                className="absolute inset-0 bg-slate-100 dark:bg-slate-800"
                                style={{ clipPath: 'url(#leafClip)' }}
                            >
                                {/* Fluid Fill Animation */}
                                <motion.div
                                    initial={{ y: "110%" }}
                                    animate={{ y: ["110%", "-10%"] }}
                                    transition={{
                                        duration: 1.8,
                                        ease: "easeInOut",
                                        repeat: Infinity,
                                        repeatDelay: 0.2
                                    }}
                                    className="absolute inset-0 bg-gradient-to-t from-emerald-600 via-emerald-500 to-teal-400 w-full h-[150%]"
                                >
                                    {/* Wave Effect */}
                                    <div className="absolute top-0 left-0 w-full h-6 bg-white/40 rounded-[100%] blur-[2px] animate-pulse"></div>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 text-center"
                    >
                        <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-white tracking-widest uppercase flex items-center gap-2">
                            Agri<span className="text-emerald-500">OS</span>
                        </h2>
                        <div className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mt-2 font-bold">Growing...</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Loader;
