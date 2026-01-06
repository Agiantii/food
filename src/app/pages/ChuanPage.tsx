import { motion } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import imgImage10 from "@/assets/c0a6632df21d40091cb0bda36f0dd1a9cd334cdd.png";
import imgImage11 from "@/assets/f4e6560bd4ab48827f39ee39bfa04a4784c54fcb.png";
import imgImage12 from "@/assets/41651e6a233993c6e4487469253a73d629b36ed1.png";
import imgImage13 from "@/assets/1e38cb014e7f8a5ae66b09b7894208999f97b127.png";

interface ChuanPageProps {
  onNavigate: (page: string) => void;
}

export function ChuanPage({ onNavigate }: ChuanPageProps) {
  const dishes = [
    { 
      name: '上河帮菜', 
      image: imgImage11, 
      side: 'left',
      description: '以成都和乐山菜为代表，特点是味型丰富，清鲜和醇浓并重'
    },
    { 
      name: '自贡盐帮菜', 
      image: imgImage12, 
      side: 'right',
      description: '味厚、味重、味丰，注重调味，善用椒姜，料精而味厚'
    },
    { 
      name: '下河帮菜', 
      image: imgImage13, 
      side: 'left',
      description: '以重庆、达州菜为代表，大方粗犷，以味厚、味浓著称'
    },
  ];

  return (
    <div className="bg-[#ff9066] min-h-screen w-full">
      <Navigation currentPage="chuan" onNavigate={onNavigate} />
      
      <div className="pt-[64px] sm:pt-[170px] px-4">
        {/* Hero Section */}
        <motion.div
          className="flex flex-col gap-4 sm:gap-6 md:gap-[24px] items-center max-w-[90%] mx-auto mt-6 sm:mt-8 md:mt-[27px] mb-8 sm:mb-12 md:mb-[100px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="w-full rounded-[20px] sm:rounded-[60px] md:rounded-[100px] lg:rounded-[156px] overflow-hidden shadow-2xl"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <img 
              alt="川菜" 
              className="w-full h-auto max-h-[300px] sm:max-h-[400px] md:max-h-[600px] lg:max-h-none object-cover" 
              src={imgImage10} 
            />
          </motion.div>
          <motion.div
            className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center text-[20px] sm:text-[36px] md:text-[60px] lg:text-[101.014px] text-black text-center w-full"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="leading-[normal]">"食在中国，味在四川"</p>
          </motion.div>
        </motion.div>

        {/* Dishes Section */}
        <div className="flex flex-col gap-8 sm:gap-12 md:gap-[100px] lg:gap-[171px] items-center max-w-[90%] mx-auto mb-8 sm:mb-12 md:mb-[100px] px-2">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              className={`flex flex-col ${dish.side === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-6 sm:gap-8 md:gap-[60px] lg:gap-[120px] items-center w-full`}
              initial={{ opacity: 0, x: dish.side === 'left' ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <motion.div
                className="flex-shrink-0 w-full md:w-auto"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col items-center gap-4 sm:gap-6 md:gap-[20px]">
                  <div className="font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] text-[24px] sm:text-[40px] md:text-[60px] lg:text-[114.968px] text-[#ed5126] text-center">
                    <p className="leading-[normal]">{dish.name}</p>
                  </div>
                  <div className="font-['KaiTi:Regular',sans-serif] text-[16px] sm:text-[20px] md:text-[26px] lg:text-[32px] text-black text-center max-w-full md:max-w-[300px]">
                    <p className="leading-[1.4]">{dish.description}</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                className="h-[200px] sm:h-[300px] md:h-[400px] lg:h-[629px] w-full max-w-[250px] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[908px] rounded-[20px] sm:rounded-[60px] md:rounded-[100px] lg:rounded-[179.283px] overflow-hidden shadow-xl"
                whileHover={{ 
                  scale: 1.05, 
                  rotate: index % 2 === 0 ? 2 : -2,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                }}
                transition={{ duration: 0.4 }}
              >
                <img 
                  alt={dish.name} 
                  className="size-full object-cover" 
                  src={dish.image} 
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Description */}
        <motion.div
          className="flex flex-col items-center mb-8 sm:mb-12 md:mb-[100px] gap-4 sm:gap-6 md:gap-[30px] px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-[1px] sm:h-[2px] w-full max-w-[300px] sm:max-w-[500px] md:max-w-[800px] bg-[#ed5126]" />
          <div className="font-['STXingkai:Regular',sans-serif] text-[16px] sm:text-[24px] md:text-[36px] lg:text-[56px] text-black text-center max-w-full md:max-w-[800px] lg:max-w-[1400px]">
            <p className="leading-[1.5]">
              川菜取材广泛，调味多变，菜式多样，口味清鲜醇浓并重,
              <br className="hidden sm:block" />
              以善用麻辣调味著称，并以其别具一格的烹调方法和浓郁的地方风味闻名
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
