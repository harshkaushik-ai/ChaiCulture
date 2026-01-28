
import React, { useState, useEffect } from 'react';
import { hover, motion, useMotionValue, useSpring } from 'framer-motion';

const App = () => {
  const logoUrl = "https://static.wixstatic.com/media/4f7d9c_3ab929fd1fe54391b82e3fa5101a4330~mv2.png/v1/crop/x_246,y_88,w_533,h_561/fill/w_233,h_245,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ChatGPT%20Image%20May%2029%2C%202025%2C%2006_05_45%20PM-Photoroom%20(1).png";
  const [email, setEmail] = useState("");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const shadowX = useSpring(mouseX, springConfig);
  const shadowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Slogan text split for staggered animation
  const slogan = "Crafted Heritage in Every Sip";

  return (
    <div className="min-h-screen bg-[#1a1512] flex flex-col items-center justify-center relative overflow-hidden font-serif selection:bg-[#d4af37] selection:text-white">
      
      {/* Dynamic Background Glow */}
      <motion.div 
        style={{ x: shadowX, y: shadowY }}
        className="absolute w-[600px] h-[600px] bg-[#d4af37] opacity-[0.12] blur-[150px] rounded-full pointer-events-none"
      />

      {/* Raw Paper Texture */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] mix-blend-overlay"></div>

      <main className="z-10 flex flex-col items-center px-6 max-w-4xl w-full text-center">
        
        {/* Animated Logo */}
        <motion.div 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6"
        >
          <img
            src={logoUrl}
            alt="Chai Culture Logo"
            className="w-32 md:w-44 h-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          />
        </motion.div>

        <div className="space-y-6 mb-12">
          {/* Secondary Slogan (Small Label) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-4"
          >
            <div className="h-[1px] w-6 bg-[#d4af37]/30"></div>
            <span className="text-[#d4af37] tracking-[0.4em] text-[10px] uppercase font-bold">
              Brew the Royal Tradition
            </span>
            <div className="h-[1px] w-6 bg-[#d4af37]/30"></div>
          </motion.div>

          {/* Primary Slogan with Gold Foil Effect */}
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="relative text-4xl md:text-7xl font-medium leading-tight max-w-3xl mx-auto"
          >
            <motion.span
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="bg-gradient-to-r from-[#d4af37] via-[#f9e79f] to-[#d4af37] bg-[length:200%_auto] bg-clip-text text-transparent italic"
              style={{ WebkitBackgroundClip: 'text' }}
            >
              Crafted Heritage
            </motion.span>
            <span className="text-[#fffdf5] block md:inline md:ml-4">
              in Every Sip
            </span>
          </motion.h3>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.4 }}
            className="text-[#fffdf5] font-sans font-light max-w-lg mx-auto leading-relaxed text-sm tracking-wide"
          >
            From the tea estates of India to your finest porcelain — experience 
            the premium instant chai curated for modern royalty.
          </motion.p>
        </div>

        {/* Premium Input Area */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="w-full max-w-md mt-4 group"
        >
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 bg-white/5 backdrop-blur-xl p-2 rounded-2xl border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-700 shadow-2xl">
            <input
              type="email"
              placeholder="Join the Royal Circle"
              className="w-full bg-transparent py-4 px-6 outline-none font-sans text-sm text-white placeholder:text-[#d4af37]/30"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <motion.button 
            whileTap={{scale:0.95}}
            className="bg-[#d4af37] text-[#1a1512] px-8 py-4 rounded-xl md:rounded-full uppercase text-[10px] tracking-widest font-bold hover:bg-[#fffdf5] transition-colors duration-500 whitespace-nowrap"
            >
              Notify Me
            </motion.button>
          </div>
        </motion.div>

        {/* Launching Soon Indicator */}
        <div className="mt-8 mb-14 flex flex-col items-center gap-4">
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 40 }}
            transition={{ delay: 2.2, duration: 1.5 }}
            className="w-[1px] bg-gradient-to-b from-[#d4af37] to-transparent" 
          />
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#d4af37]/80 font-bold">
            Coming Soon
          </p>
        </div>
      </main>

      {/* Footer Socials */}
      <footer className="absolute mt-6 bottom-10 w-full flex justify-center gap-10 text-[#d4af37]/40">
        {['Instagram', 'Facebook', 'LinkedIn'].map((social, i) => (
          <motion.a 
            key={social}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 + (i * 0.2) }}
            href="#" 
            className="hover:text-[#d4af37] transition-all font-sans text-[9px] font-bold tracking-[0.3em] uppercase hover:border-b border-[#d4af37]"
          >
            {social}
          </motion.a>
        ))}
      </footer>
    </div>
  );
};

export default App;