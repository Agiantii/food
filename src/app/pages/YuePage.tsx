import { motion } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import imgImage13 from "figma:asset/04d9e5913fee9fab310a7f206522a8d339989bba.png";
import imgImage15 from "figma:asset/ad778017e7a969d1eaa4e7cc04db2136186cffe4.png";
import imgImage16 from "figma:asset/36e1442ca12b19e5277cc3911a8b9a5e0507978d.png";
import imgImage17 from "figma:asset/e55b710e2d18e4f9a4fb375d975fe0db54dbdda1.png";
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
      className="flex flex-col gap-[20.111px] items-center w-[960px]"
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
    >
      <motion.div
        className="relative overflow-hidden"
        whileHover={{ scale: 1.08, y: -10 }}
        transition={{ duration: 0.4 }}
      >
        <div className={`${isFlipped ? 'rotate-180 scale-y-[-100%]' : ''}`}>
          <div 
            className="h-[524.07px] w-[739.863px] mask-alpha mask-intersect mask-no-clip mask-no-repeat rounded-[40px] overflow-hidden shadow-2xl"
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
        className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center text-[#ed5126] text-[52.303px] text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2 }}
      >
        <p className="leading-[normal]">{title}</p>
      </motion.div>
      
      <div className="h-[4px] w-[297.64px] bg-white" />
      
      <motion.div
        className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center text-[37.313px] text-black text-center w-[808px]"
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
    <div className="bg-[#ffa97e] min-h-screen w-[1920px] mx-auto">
      <Navigation currentPage="yue" onNavigate={onNavigate} />
      
      <div className="pt-[170px]">
        {/* Hero Section */}
        <motion.div
          className="flex flex-col items-center mt-[122px] mb-[100px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="font-['STXingkai:Regular',sans-serif] text-[48px] text-black text-center mb-[79px] max-w-[1210px]"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="leading-[normal]">
              粤菜源自中原，取百家之长，"五滋""六味"。
            </p>
          </motion.div>

          <motion.div
            className="w-[1515px] rounded-[296px] overflow-hidden shadow-2xl"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
          >
            <img 
              alt="粤菜" 
              className="w-full h-[972px] object-cover" 
              src={imgImage17} 
            />
          </motion.div>
        </motion.div>

        {/* Cards Section */}
        <div className="flex flex-col gap-[150px] items-center mb-[100px]">
          {dishes.map((dish, index) => (
            <div 
              key={dish.title} 
              className={index % 2 === 0 ? 'mr-[800px]' : 'ml-[800px]'}
            >
              <MaskedCard {...dish} delay={index * 0.2} />
            </div>
          ))}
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
              粤菜用料广博奇杂，配料多而巧，装饰美而艳，
              <br />
              讲究鲜、嫩、爽、滑、浓，追求原料的本味、清鲜味
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
