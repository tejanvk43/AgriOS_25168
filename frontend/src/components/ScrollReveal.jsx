import React from 'react';
import { motion } from 'framer-motion';

const ScrollReveal = ({
    children,
    width = "100%",
    className = "",
    direction = "up",
    delay = 0,
    duration = 0.5
}) => {
    const variants = {
        hidden: {
            opacity: 0,
            y: direction === "up" ? 50 : direction === "down" ? -50 : 0,
            x: direction === "left" ? 50 : direction === "right" ? -50 : 0,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            transition: {
                duration: duration,
                delay: delay,
                ease: [0.25, 0.46, 0.45, 0.94] // Smooth ease-out-quad
            }
        }
    };

    return (
        <div style={{ width }} className={className}>
            <motion.div
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default ScrollReveal;
