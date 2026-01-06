import { motion } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import imgImage13 from "@/assets/04d9e5913fee9fab310a7f206522a8d339989bba.png";
import imgImage15 from "@/assets/ad778017e7a969d1eaa4e7cc04db2136186cffe4.png";
import imgImage16 from "@/assets/36e1442ca12b19e5277cc3911a8b9a5e0507978d.png";
import imgImage17 from "@/assets/e55b710e2d18e4f9a4fb375d975fe0db54dbdda1.png";
import { imgImage12, imgImage14 } from "../../imports/svg-9q04i";

interface YuePageProps {
  onNavigate: (page: string) => void;
}

function MaskedCard({ 
  image, 
  title, 
  description, 
  isFlipped, 
  delay = 0 
}: { 
  image: string; 
  title: string; 
  description: string; 
  isFlipped?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      className="flex flex-col gap-4 sm:gap-5 md:gap-[20.111px] items-center w-full max-w-[300px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[960px]"
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
    >
      <motion.div
        className="relative overflow-hidden w-full"
        whileHover={{ scale: 1.08, y: -10 }}
        transition={{ duration: 0.4 }}
      >
        <div className={`${isFlipped ? 'rotate-180 scale-y-[-100%]' : ''}`}>
          <div 
            className="h-[200px] sm:h-[300px] md:h-[400px] lg:h-[524.07px] w-full max-w-[250px] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[739.863px] mask-alpha mask-intersect mask-no-clip mask-no-repeat rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl"
            style={{ 
              maskImage: `url('${isFlipped ? imgImage12 : imgImage14}')`,
              maskSize: '740.608px 436.739px',
              maskPosition: 'center'
            }}
          >
            <motion.img 
              alt={title} 
              className="size-full object-cover" 
              src={image}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>
      </motion.div>
      
      <motion.div
        className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center text-[#ed5126] text-[16px] sm:text-[24px] md:text-[36px] lg:text-[52.303px] text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2 }}
      >
        <p className="leading-[normal]">{title}</p>
      </motion.div>
      
      <div className="h-[2px] sm:h-[3px] md:h-[4px] w-[100px] sm:w-[150px] md:w-[200px] lg:w-[297.64px] bg-white" />
      
      <motion.div
        className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center text-[14px] sm:text-[20px] md:text-[28px] lg:text-[37.313px] text-black text-center w-full max-w-[200px] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[808px]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.3 }}
      >
        <p className="leading-[normal]">{description}</p>
      </motion.div>
    </motion.div>
  );
}

export function YuePage({ onNavigate }: YuePageProps) {
  const dishes = [
    {
      image: imgImage15,
      title: '广州菜',
      description: '广州菜又称广府菜（即广州府菜），是粤菜的代表，源自中原，取百家之长，烹调技艺多样善变',
      isFlipped: false
    },
    {
      image: imgImage13,
      title: '潮州菜',
      description: '潮州菜食材讲究、选料广博、做工精细、中西结合、质鲜味美、注重养生，着意追求色香味俱全，有中国最高端菜系之称',
      isFlipped: true
    },
    {
      image: imgImage16,
      title: '客家菜',
      description: '客家菜，如同客家语一样古老，是中华汉族饮食文化重要组成部分，是中原汉人迁徙南方定居下来后创造出一种新的饮食文化。客家菜可分为"山系""水系""散客菜"。',
      isFlipped: false
    },
  ];

  return (
    <div className="bg-[#ffa97e] min-h-screen w-full">
      <Navigation currentPage="yue" onNavigate={onNavigate} />
      
      <div className="pt-[64px] sm:pt-[170px] px-4">
        {/* Hero Section */}
        <motion.div
          className="flex flex-col items-center mt-8 sm:mt-[122px] mb-8 sm:mb-[100px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="font-['STXingkai:Regular',sans-serif] text-[16px] sm:text-[24px] md:text-[36px] lg:text-[48px] text-black text-center mb-8 sm:mb-[79px] max-w-full md:max-w-[800px] lg:max-w-[1210px]"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="leading-[normal]">
              粤菜源自中原，取百家之长，"五滋""六味"。
            </p>
          </motion.div>

          <motion.div
            className="w-full max-w-[300px] sm:max-w-[500px] md:max-w-[800px] lg:max-w-[1515px] rounded-[20px] sm:rounded-[80px] md:rounded-[150px] lg:rounded-[296px] overflow-hidden shadow-2xl"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
          >
            <img 
              alt="粤菜" 
              className="w-full h-auto max-h-[200px] sm:max-h-[400px] md:max-h-[600px] lg:max-h-[972px] object-cover" 
              src={imgImage17} 
            />
          </motion.div>
        </motion.div>

        {/* Cards Section */}
        <div className="flex flex-col gap-8 sm:gap-12 md:gap-[100px] lg:gap-[150px] items-center mb-8 sm:mb-[100px] px-2">
          {dishes.map((dish, index) => (
            <div 
              key={dish.title} 
              className="w-full flex justify-center"
            >
              <MaskedCard {...dish} delay={index * 0.2} />
            </div>
          ))}
        </div>

        {/* Bottom Description */}
        <motion.div
          className="flex flex-col items-center mb-8 sm:mb-[100px] gap-4 sm:gap-6 md:gap-[30px] px-2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-[1px] sm:h-[2px] w-full max-w-[200px] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[800px] bg-white" />
          <div className="font-['STXingkai:Regular',sans-serif] text-[16px] sm:text-[24px] md:text-[36px] lg:text-[56px] text-black text-center max-w-full md:max-w-[800px] lg:max-w-[1400px]">
            <p className="leading-[1.5]">
              粤菜用料广博奇杂，配料多而巧，装饰美而艳，
              <br className="hidden sm:block" />
              讲究鲜、嫩、爽、滑、浓，追求原料的本味、清鲜味
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
