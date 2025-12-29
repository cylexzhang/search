import { motion } from 'framer-motion';

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3"
    >
      {/* TikTok-style logo */}
      <div className="relative w-10 h-10">
        <motion.div
          animate={{ 
            x: [0, 2, 0],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute inset-0 bg-[var(--tiktok-cyan)] rounded-lg transform translate-x-1"
        />
        <motion.div
          animate={{ 
            x: [0, -2, 0],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5
          }}
          className="absolute inset-0 bg-[var(--tiktok-pink)] rounded-lg transform -translate-x-1"
        />
        <div className="absolute inset-0 bg-white rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
            <path
              d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.07A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"
              fill="#0f0f14"
            />
          </svg>
        </div>
      </div>
      
      {/* Text */}
      <div className="font-display font-black text-2xl">
        <span className="text-white">Tik</span>
        <span className="gradient-text">Tok</span>
        <span className="text-gray-400 font-medium text-lg ml-2">Search</span>
      </div>
    </motion.div>
  );
}
