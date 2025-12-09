import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const HeroCarousel = ({ data }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { t } = useTranslation();

    // Use passed data or fallback to a default if still loading/null
    // (Though parent ensures loading state first, redundancy is good)
    const slides = data && data.length > 0 ? data.map((scheme, idx) => ({
        id: scheme.id,
        title: scheme.name,
        subtitle: scheme.description,
        image: scheme.image_url || `https://source.unsplash.com/random/1200x800/?agriculture,${idx}`,
        color: idx % 2 === 0 ? "from-green-600/90 to-emerald-800/90" : "from-blue-600/90 to-indigo-800/90"
    })) : [
        // Fallback or Skeleton could go here
        {
            id: 1,
            title: "Loading Schemes...",
            subtitle: "Please wait.",
            image: "https://images.unsplash.com/photo-1625246333195-bf46fe058a2e?q=80&w=1200",
            color: "from-gray-600/90 to-gray-800/90"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-64 md:h-80 rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl group mx-auto max-w-[1920px]">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    <img
                        src={slides[currentIndex].image}
                        alt="Hero"
                        className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentIndex].color} mix-blend-multiply opacity-80`}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-2/3 text-white z-10">
                <motion.span
                    key={`tag-${currentIndex}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/10"
                >
                    {t('featured_insight')}
                </motion.span>
                <motion.h1
                    key={`title-${currentIndex}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-5xl font-display font-bold mb-3 leading-tight"
                >
                    {slides[currentIndex].title}
                </motion.h1>
                <motion.p
                    key={`desc-${currentIndex}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-white/90 font-medium mb-6 max-w-lg"
                >
                    {slides[currentIndex].subtitle}
                </motion.p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-green-50 transition-colors cursor-pointer"
                >
                    {t('learn_more')} <ChevronRight size={18} />
                </motion.button>
            </div>

            {/* Pagination Indicators */}
            <div className="absolute bottom-8 right-8 flex gap-2 z-10">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
