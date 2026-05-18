import { motion } from 'motion/react';

export default function Equalizer({ count = 12, className = "" }) {
  return (
    <div className={`flex items-end gap-[2px] h-12 ${className}`}>
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            height: [
              '20%', '80%', '40%', '100%', '30%', '90%', '50%', '20%'
            ]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut"
          }}
          className="w-1 bg-gradient-to-t from-purple-500 via-blue-400 to-white/80 rounded-full"
        />
      ))}
    </div>
  );
}
