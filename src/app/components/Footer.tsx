import { motion } from 'motion/react';

export function Footer() {
  return (
    <motion.div
      className="bg-[#ff774e] flex flex-col items-center justify-center px-[675px] py-[88px] w-full"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="font-['FangSong:Regular',sans-serif] text-[100px] text-[#9e5a22]"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <p className="leading-[normal]">食为天@2026</p>
      </motion.div>
    </motion.div>
  );
}
