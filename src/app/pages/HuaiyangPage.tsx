import { motion } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import imgImage23 from "@/assets/da97454ce913a900ddde2b76ea3c959a38a38003.png";
import imgImage24 from "@/assets/6636aaccf527876a94d8deac8d96c19f1bb9f781.png";
import imgImage25 from "@/assets/a83466af837a25130157ef243ef16e8c5be3e886.png";
import imgImage26 from "@/assets/56c8c49bfd0b3290ad160c7de8f9c3cd24587463.png";
import imgImage27 from "@/assets/44e5a2bfa7ec8d057730a5bee4d7cc3f9659070f.png";

interface HuaiyangPageProps {
  onNavigate: (page: string) => void;
}

// Section Title Component
function SectionTitle({ title, delay = 0 }: { title: string; delay?: number }) {
  return (
    <motion.div
      className="flex flex-col gap-6 items-center w-full px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
    >
      <motion.div
        className="flex flex-col font-['STXingkai:Regular',sans-serif] justify-center text-[32px] sm:text-[48px] md:text-[64px] lg:text-[100px] text-center text-white w-full"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
      >
        <p className="leading-[normal]">{title}</p>
      </motion.div>
      <motion.div
        className="flex h-[2px] sm:h-[3px] md:h-[4px] items-center justify-center w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[549px]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: delay + 0.4 }}
      >
        <div className="rotate-[0.417deg]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 549.015 8" width="100%" height="8">
            <path d="M0 4H549.015" stroke="#ED5126" strokeWidth="8" />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HuaiyangPage({ onNavigate }: HuaiyangPageProps) {
  const images = [
    { src: imgImage23, size: 'h-[329px] w-[439.285px]', position: 'left-[177px] top-[10302px]' },
    { src: imgImage24, size: 'h-[256px] w-[342px]', position: 'left-[225px] top-[10821px]' },
    { src: imgImage25, size: 'h-[419px] w-[559px]', position: 'left-[1290px] top-[10402px]' },
    { src: imgImage26, size: 'h-[301px] w-[401px]', position: 'left-[1181px] top-[10890px]' },
    { src: imgImage27, size: 'h-[739px] w-[986px]', position: 'left-[396px] top-[10302px]' },
  ];

  return (
    <div className="bg-[#ff9066] min-h-screen w-full">
      <Navigation currentPage="huaiyang" onNavigate={onNavigate} />
      
      <div className="pt-[64px] sm:pt-[170px]">
        {/* Hero Section */}
        <motion.div
          className="flex flex-col items-center mt-[100px] mb-[100px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="font-['STXingkai:Regular',sans-serif] text-[24px] sm:text-[36px] md:text-[48px] lg:text-[96px] text-black text-center mb-8"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="leading-[normal]">淮扬菜</p>
          </motion.div>

          <motion.div
            className="font-['STXingkai:Regular',sans-serif] text-[16px] sm:text-[20px] md:text-[28px] lg:text-[40px] text-black text-center max-w-[800px] lg:max-w-[1200px]"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="leading-[1.5]">
              淮扬菜是中国传统四大菜系之一，发源于扬州、淮安，始于春秋，兴于隋唐，盛于明清。
            </p>
          </motion.div>
        </motion.div>

        {/* Huaiyang Cuisine Section */}
        <div className="relative py-[100px] min-h-[2000px]">
          <div className="flex justify-center mb-[100px]">
            <SectionTitle title="淮扬" />
          </div>
          <div className="relative h-[900px] w-[1672px] mx-auto">
            {images.map((img, index) => (
              <motion.div
                key={index}
                className={`absolute ${img.size} rounded-[137px] overflow-hidden shadow-xl`}
                style={{
                  left: parseInt(img.position.match(/left-\[(\d+)px\]/)?.[1] || '0') - 177,
                  top: parseInt(img.position.match(/top-\[(\d+)px\]/)?.[1] || '0') - 10302,
                }}
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.1, 
                  zIndex: 10,
                  rotate: index % 2 === 0 ? 5 : -5
                }}
              >
                <img alt={`Huaiyang Dish ${index + 1}`} className="size-full object-cover" src={img.src} />
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="flex flex-col items-center mt-[100px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="h-[1px] w-[1311.5px] bg-white mb-8" />
            <div className="flex flex-col font-['STXingkai:Regular',sans-serif] justify-center text-[60.936px] text-black text-center">
              <p className="leading-[normal]">调味清淡味，强调本味，重视调汤，风味清鲜</p>
            </div>
          </motion.div>
        </div>

        {/* Additional Description Section */}
        <motion.div
          className="flex flex-col items-center mb-[100px] px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-[1px] w-[800px] bg-white" />
          <div className="font-['STXingkai:Regular',sans-serif] text-[16px] sm:text-[20px] md:text-[28px] lg:text-[40px] text-black text-center max-w-[800px] lg:max-w-[1200px]">
            <p className="leading-[1.5]">
              淮扬菜以本味本色为特色，菜品风格雅丽，形质均美。选料严谨，制作精细，注重刀工，调味清淡，
              <br />
              讲究火候，擅长炖、焖、煨、焐等烹饪技法。
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}