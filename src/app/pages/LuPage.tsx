import { motion } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import imgImage11 from "figma:asset/49cfe6f2cce8fb00c3c452d9c76cd567a5b77113.png";
import imgImage15 from "figma:asset/694b01b5aff9ab874d8957d9e616944b909dfe08.png";
import imgImage16 from "figma:asset/dc1d3ccfeca17446c58e9bc6801946689e5bb9f5.png";
import imgImage17 from "figma:asset/9e0370cea4820a4e26b7c6382fcd97958a907aba.png";
import imgImage18 from "figma:asset/c1a0dfa477c98938ffd1e2f6eda61e7493d69bc7.png";

interface LuPageProps {
  onNavigate: (page: string) => void;
}

export function LuPage({ onNavigate }: LuPageProps) {
  const images = [
    { src: imgImage11, rotation: 14.216, gridArea: 'center' },
    { src: imgImage15, rotation: -10.998, gridArea: 'top-left' },
    { src: imgImage16, rotation: 18.026, gridArea: 'bottom-right' },
    { src: imgImage17, rotation: -12.369, gridArea: 'middle-left' },
    { src: imgImage18, rotation: -21.866, gridArea: 'bottom-left' },
  ];

  return (
    <div className="bg-[#ffa97e] min-h-screen w-[1920px] mx-auto">
      <Navigation currentPage="lu" onNavigate={onNavigate} />
      
      <div className="pt-[170px]">
        {/* Hero Section */}
        <motion.div
          className="flex flex-col items-center mt-[53px] mb-[100px] mx-auto w-[1826px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="relative w-full">
            <motion.div
              className="w-full rounded-[264px] overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <img 
                alt="鲁菜" 
                className="w-full h-[1027px] object-cover" 
                src={imgImage11} 
              />
            </motion.div>
            
            {/* Large Character Overlay */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5, type: "spring" }}
            >
              <div className="font-['STXingkai:Regular',sans-serif] text-[318.083px] text-black text-center opacity-80">
                <p className="leading-[normal]">鲁</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="font-['STXingkai:Regular',sans-serif] text-[40px] text-white text-center mt-[53px] max-w-[1508px]"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p className="leading-[normal]">
              取材广泛，选料精细，讲究丰满实惠，烹调方法全面，精于制汤，善以葱调味。
            </p>
          </motion.div>
        </motion.div>

        {/* Scattered Dishes Gallery */}
        <div className="relative w-[1743px] h-[2000px] mx-auto mb-[100px]">
          {images.map((img, index) => {
            let position = { top: 0, left: 0 };
            
            switch(img.gridArea) {
              case 'top-left':
                position = { top: 0, left: 0 };
                break;
              case 'center':
                position = { top: 459, left: 707 };
                break;
              case 'middle-left':
                position = { top: 911, left: -10 };
                break;
              case 'bottom-right':
                position = { top: 1332, left: 712 };
                break;
              case 'bottom-left':
                position = { top: 1729, left: -81 };
                break;
            }

            return (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  top: position.top,
                  left: position.left,
                }}
                initial={{ 
                  opacity: 0, 
                  scale: 0.3, 
                  rotate: 0,
                  y: 100
                }}
                whileInView={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: img.rotation,
                  y: 0
                }}
                viewport={{ once: true, margin: "-200px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ 
                  scale: 1.15, 
                  rotate: img.rotation + 8,
                  zIndex: 10,
                  boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.6)"
                }}
              >
                <div className="h-[488.044px] w-[867.633px] rounded-[180px] overflow-hidden shadow-2xl">
                  <img 
                    alt={`Shandong Dish ${index + 1}`} 
                    className="size-full object-cover" 
                    src={img.src} 
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Description */}
        <motion.div
          className="flex flex-col items-center mb-[100px] gap-[30px]"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-[2px] w-[800px] bg-white" />
          <div className="font-['STXingkai:Regular',sans-serif] text-[56px] text-black text-center max-w-[1400px]">
            <p className="leading-[1.5]">
              鲁菜历史悠久，是中国四大菜系之首，
              <br />
              以其香、鲜、味纯而著名，讲究原料质地优良，以盐提鲜，以汤壮鲜
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
