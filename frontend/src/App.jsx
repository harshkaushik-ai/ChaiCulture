// import React, { useState } from 'react';

// const App = () => {
//   const logoUrl = "https://static.wixstatic.com/media/4f7d9c_3ab929fd1fe54391b82e3fa5101a4330~mv2.png/v1/crop/x_246,y_88,w_533,h_561/fill/w_233,h_245,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ChatGPT%20Image%20May%2029%2C%202025%2C%2006_05_45%20PM-Photoroom%20(1).png";

//   const [email, setEmail] = useState("");

//   return (
//     <div className="min-h-screen bg-[#fffdf5] flex flex-col items-center justify-center relative overflow-hidden font-serif selection:bg-[#d4af37] selection:text-white">

//       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] "></div>

//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37] opacity-[0.05] blur-[120px] rounded-full"></div>

//       <div className="absolute top-8 left-8 w-24 h-24 border-t border-l border-[#d4af37]/40 hidden md:block"></div>
//       <div className="absolute bottom-8 right-8 w-24 h-24 border-b border-r border-[#d4af37]/40 hidden md:block"></div>

//       <main className="z-10 flex flex-col items-center px-6 max-w-4xl w-full text-center">

//         <div className="mb-2 group transition-all duration-1000">
//           <img
//             src={logoUrl}
//             alt="Chai Culture Logo"
//             className=" w-40 md:w-56 h-auto drop-shadow-[0_10px_10px_rgba(61,43,31,0.2)] group-hover:drop-shadow-[0_15px_15px_rgba(212,175,55,0.3)] transition-all"
//           />
//         </div>

//         <div className="space-y-4 mb-12">
//           <h1 className="text-[#3d2b1f] text-2xl md:text-3xl tracking-[0.15em] uppercase font-light mb-2">
//             Chai <span className="font-bold text-[#d4af37]">Culture</span>
//           </h1>

//           <div className="flex items-center justify-center gap-4 mb-4">
//             <div className="h-[1px] w-8 bg-[#d4af37]/40"></div>
//             <h2 className="text-[#d4af37] tracking-[0.4em] text-[10px] md:text-xs uppercase font-bold">
//               Brew the Royal Tradition
//             </h2>
//             <div className="h-[1px] w-8 bg-[#d4af37]/40"></div>
//           </div>

//           <h3 className="text-[#3d2b1f] text-4xl md:text-6xl font-medium leading-[1.1] max-w-2xl mx-auto">
//             Heritage in Every <span className="italic font-normal text-[#d4af37]">Sip</span>
//           </h3>

//           <p className="text-[#5c4a3c] font-sans font-light max-w-lg mx-auto leading-relaxed mt-6 opacity-80">
//             From the tea estates of India to your finest porcelain - experience
//             the premium instant chai curated for modern royalty.
//           </p>
//         </div>

//         <div className="w-full max-w-md mt-4">
//           <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-0 bg-white/40 backdrop-blur-sm p-2 md:p-1.5 rounded-2xl md:rounded-full border border-[#d4af37]/20 shadow-lg focus-within:border-[#d4af37]/60 transition-all duration-500">

//             <input
//               type="email"
//               required
//               placeholder="Join the Royal Circle"
//               className="w-full bg-transparent py-4 md:py-3 px-6 outline-none font-sans text-sm text-[#4b3323] placeholder:text-[#3d2b1f]/40 text-center md:text-left "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />

            // <button className="w-full md:w-auto bg-[#3d2b1f] text-[#d4af37] px-10 py-4 md:py-3 rounded-xl md:rounded-full uppercase text-[10px] tracking-widest font-bold hover:bg-[#d4af37] hover:text-[#3d2b1f] transition-all duration-500 whitespace-nowrap shadow-md">
            //   Notify Me
            // </button>

//           </div>
//         </div>

//         <div className=" mt-10  flex flex-col items-center gap-2 mb-2">
//         <div className="w-px h-12 bg-gradient-to-b from-[#d4af37] to-transparent"></div>
//         <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-bold">
//           Launching Soon
//         </p>
//       </div>

//       </main>

//       <footer className="pb-10 pt-4 w-full flex flex-wrap justify-center gap-x-12 gap-y-6 px-6 text-[#3d2b1f]/40 z-20">
//       {['Instagram', 'Facebook', 'Twitter'].map((social) => (
//         <a key={social} href="#" className="hover:text-[#d4af37] transition-all font-sans text-[11px] font-bold tracking-[0.2em] uppercase relative group">
//           {social}
//           <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] transition-all group-hover:w-full"></span>
//         </a>
//       ))}
//     </footer>

//     </div>
//   );
// };

// export default App;


import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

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

  return (
    <div className="min-h-screen bg-[#1a1512] flex flex-col items-center justify-center relative overflow-hidden font-serif selection:bg-[#d4af37] selection:text-white">

      <motion.div 
        style={{ x: shadowX, y: shadowY }}
        className="absolute w-[600px] h-[600px] bg-[#d4af37] opacity-[0.15] blur-[150px] rounded-full pointer-events-none"
      />

      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] mix-blend-overlay"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-8 left-8 w-24 h-24 border-t border-l border-[#d4af37]/40 hidden md:block" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute bottom-8 right-8 w-24 h-24 border-b border-r border-[#d4af37]/40 hidden md:block" 
      />

      <main className="z-10 flex flex-col items-center px-6 max-w-4xl w-full text-center">

        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-2 group"
        >
          <img
            src={logoUrl}
            alt="Chai Culture Logo"
            className="w-40 md:w-56 h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        <div className="space-y-4 mb-12">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#d4af37] text-2xl md:text-3xl tracking-[0.2em] uppercase font-light mb-2"
          >
            Chai <span className="font-bold">Culture</span>
          </motion.h1>

          <motion.h3 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-[#fffdf5] text-4xl md:text-7xl font-medium leading-[1.1] max-w-3xl mx-auto"
          >
            Heritage in Every <span className="italic font-normal text-[#d4af37] border-b border-[#d4af37]/30">Sip</span>
            
          </motion.h3>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1.2 }}
            className="text-[#fffdf5] font-sans font-light max-w-lg mx-auto leading-relaxed mt-6"
          >
            From the tea estates of India to your finest porcelain - experience
            the premium instant chai curated for modern royalty.
          </motion.p>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="w-full max-w-md mt-4 group"
        >
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-0 bg-white/5 backdrop-blur-md p-2 rounded-2xl border border-[#d4af37]/20 group-hover:border-[#d4af37]/50 transition-all duration-500 shadow-2xl">
            <input
              type="email"
              required
              placeholder="Join the Royal Circle"
              className="w-full bg-transparent py-4 md:py-3 px-6 outline-none font-sans text-sm text-white placeholder:text-[#d4af37]/40"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="relative overflow-hidden w-full md:w-auto bg-[#d4af37] text-[#1a1512] px-10 py-4 md:py-3 rounded-xl md:rounded-full uppercase text-[10px] tracking-widest font-bold hover:scale-105 transition-all duration-300">
              Notify Me
            </button>

          </div>
        </motion.div>

        <div className="mt-12 mb-4 flex flex-col items-center gap-4">
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 48 }}
            transition={{ delay: 2, duration: 1 }}
            className="w-px bg-gradient-to-b from-[#d4af37] to-transparent" 
          />
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#d4af37] font-bold animate-pulse">
            Launching Soon
          </p>
        </div>
      </main>

      <footer className="absolute bottom-10 w-full flex justify-center gap-12 text-[#d4af37]/60">
        {['Instagram', 'Facebook', 'Twitter'].map((social, i) => (
          <motion.a 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 + (i * 0.1) }}
            key={social} 
            href="#" 
            className="hover:text-[#d4af37] transition-all font-sans text-[10px] font-bold tracking-[0.2em] uppercase relative group"
          >
            {social}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] transition-all group-hover:w-full"></span>
          </motion.a>
        ))}
      </footer>
    </div>
  );
};

export default App;