'use client'

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type FocusImageProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
};

// Screenshot that starts blurred and comes into focus when it scrolls into
// view, like focusing a diagnostic device. Sharp from the start with "reduce motion".
export default function FocusImage({ src, alt, sizes, className = "" }: FocusImageProps) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={reduceMotion ? false : { filter: "blur(8px)", opacity: 0.6 }}
            whileInView={{ filter: "blur(0px)", opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className={`relative aspect-video overflow-hidden ${className}`}
        >
            <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        </motion.div>
    );
}
