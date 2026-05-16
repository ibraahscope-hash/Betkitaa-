import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const slides = [
  {
    id: 1,
    image: 'https://files.catbox.moe/i2xkwl.jpg'
  },
  {
    id: 2,
    image: 'https://files.catbox.moe/i2xkwl.jpg'
  },
  {
    id: 3,
    image: 'https://files.catbox.moe/i2xkwl.jpg'
  }];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);
  return (
    <div className="relative w-full">
      <div className="relative rounded-[28px] overflow-hidden border-2 border-brand-secondary/60 shadow-[0_0_25px_rgba(10,244,175,0.25)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            transition={{
              duration: 0.4
            }}
            className="relative w-full h-[200px] bg-brand-primary">
            
            <img
              src={slides[current].image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover" />
            

            {/* Pagination dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
              {slides.map((_, idx) =>
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-5 bg-brand-secondary' : 'w-1.5 bg-white/60'}`}
                aria-label={`Slide ${idx + 1}`} />

              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>);

}