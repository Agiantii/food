import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { ChuanPage } from './pages/ChuanPage';
import { LuPage } from './pages/LuPage';
import { YuePage } from './pages/YuePage';
import { HuaiyangPage } from './pages/HuaiyangPage';
import imgImage5 from "@/assets/99c9f84ee8078c846202ac58c8a6d1f78e6f7ec4.png";
import imgImage10 from "@/assets/f4e6560bd4ab48827f39ee39bfa04a4784c54fcb.png";
import imgImage11 from "@/assets/41651e6a233993c6e4487469253a73d629b36ed1.png";
import imgImage12 from "@/assets/1e38cb014e7f8a5ae66b09b7894208999f97b127.png";
import imgImage14 from "@/assets/49cfe6f2cce8fb00c3c452d9c76cd567a5b77113.png";
import imgImage15 from "@/assets/694b01b5aff9ab874d8957d9e616944b909dfe08.png";
import imgImage16 from "@/assets/dc1d3ccfeca17446c58e9bc6801946689e5bb9f5.png";
import imgImage17 from "@/assets/9e0370cea4820a4e26b7c6382fcd97958a907aba.png";
import imgImage18 from "@/assets/c1a0dfa477c98938ffd1e2f6eda61e7493d69bc7.png";
import imgImage19 from "@/assets/04d9e5913fee9fab310a7f206522a8d339989bba.png";
import imgImage21 from "@/assets/ad778017e7a969d1eaa4e7cc04db2136186cffe4.png";
import imgImage22 from "@/assets/36e1442ca12b19e5277cc3911a8b9a5e0507978d.png";
import imgImage23 from "@/assets/da97454ce913a900ddde2b76ea3c959a38a38003.png";
import imgImage24 from "@/assets/6636aaccf527876a94d8deac8d96c19f1bb9f781.png";
import imgImage25 from "@/assets/a83466af837a25130157ef243ef16e8c5be3e886.png";
import imgImage26 from "@/assets/56c8c49bfd0b3290ad160c7de8f9c3cd24587463.png";
import imgImage27 from "@/assets/44e5a2bfa7ec8d057730a5bee4d7cc3f9659070f.png";
import { imgImage13, imgImage20 } from "../imports/svg-z62tu";

// Hero Section
function HeroSection() {
  return (
    <div className="relative h-[600px] sm:h-[700px] md:h-[800px] lg:h-[1200px] flex items-center justify-center overflow-hidden">
      <motion.div
        className="container mx-auto px-4 flex flex-col md:flex-row gap-8 items-center justify-between h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.div
          className="p-2 w-full md:w-auto"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="flex flex-col gap-8 h-auto md:h-[522px] items-center w-full">
            <motion.div
              className="flex flex-col font-['STXingkai:Regular',sans-serif] justify-center text-[24px] sm:text-[36px] md:text-[48px] lg:text-[96px] text-center text-black w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <p className="leading-[normal]">食为天</p>
            </motion.div>
            <motion.div
              className="flex flex-col font-['KaiTi:Regular',sans-serif] justify-center text-[16px] sm:text-[24px] md:text-[32px] lg:text-[46.79px] w-full text-black text-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <p className="leading-[normal]">四大菜系,是鲁菜、川菜、粤菜、淮扬菜的总称。</p>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          className="h-[250px] sm:h-[350px] md:h-[450px] lg:h-[798px] w-full max-w-[300px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[1154px] rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden relative"
          initial={{ x: 100, opacity: 0, scale: 0.9 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.02 }}
        >
          <img alt="Hero Image" className="size-full object-cover" src={imgImage5} />
        </motion.div>
      </motion.div>
    </div>
  );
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

// Sichuan Cuisine Section
function SichuanSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const dishes = [
    { name: '上河帮菜', image: imgImage10, side: 'left' },
    { name: '自贡盐帮菜', image: imgImage11, side: 'right' },
    { name: '下河帮菜', image: imgImage12, side: 'left' },
  ];

  return (
    <div className="relative py-8 sm:py-12 md:py-16 lg:py-[100px]">
      <div className="flex justify-center mb-8 sm:mb-12 md:mb-[100px]">
        <SectionTitle title="川" />
      </div>
      <div className="flex flex-col gap-8 sm:gap-12 md:gap-[100px] lg:gap-[171px] items-center w-full px-4 max-w-[90%] mx-auto">
        {dishes.map((dish, index) => (
          <motion.div
            key={dish.name}
            className={`flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-[40px] lg:gap-[80px] xl:gap-[464px] items-center w-full ${dish.side === 'right' ? 'md:flex-row-reverse' : ''}`}
            initial={{ opacity: 0, x: dish.side === 'left' ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <motion.div
              className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center text-[#ed5126] text-[20px] sm:text-[30px] md:text-[40px] lg:text-[114.968px] text-center cursor-pointer"
              whileHover={{ scale: 1.1, rotate: 2 }}
              transition={{ duration: 0.3 }}
              onClick={() => onNavigate('chuan')}
            >
              <p className="leading-[normal]">{dish.name}</p>
            </motion.div>
            <motion.div
              className={`${index === 1 ? 'h-[200px] sm:h-[300px] md:h-[400px] lg:h-[563px] w-[250px] sm:w-[350px] md:w-[500px] lg:w-[813px] rounded-[20px] sm:rounded-[40px] md:rounded-[80px] lg:rounded-[160.946px]' : 'h-[250px] sm:h-[350px] md:h-[500px] lg:h-[629px] w-[300px] sm:w-[400px] md:w-[600px] lg:w-[908px] rounded-[20px] sm:rounded-[40px] md:rounded-[80px] lg:rounded-[179.283px]'} overflow-hidden relative cursor-pointer`}
              whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
              transition={{ duration: 0.4 }}
              onClick={() => onNavigate('chuan')}
            >
              <img alt={dish.name} className="size-full object-cover" src={dish.image} />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Shandong Cuisine Section
function ShandongSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const images = [
    { src: imgImage14, rotation: 14.216, top: 4653, left: 902.83 },
    { src: imgImage15, rotation: -10.998, top: 4194, left: 177.83 },
    { src: imgImage16, rotation: 18.026, top: 5526, left: 907.83 },
    { src: imgImage17, rotation: -12.369, top: 5105, left: 167.83 },
    { src: imgImage18, rotation: -21.866, top: 5923.77, left: 96 },
  ];

  return (
    <div className="relative py-[100px] min-h-[3000px]">
      <div className="flex justify-center mb-[100px]">
        <SectionTitle title="鲁" />
      </div>
      <div className="relative h-[2800px]">
        {images.map((img, index) => (
          <motion.div
            key={index}
            className="absolute cursor-pointer"
            style={{
              top: img.top - 4194,
              left: img.left,
            }}
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            whileInView={{ 
              opacity: 1, 
              scale: 1, 
              rotate: img.rotation 
            }}
            viewport={{ once: true, margin: "-200px" }}
            transition={{ 
              duration: 0.8, 
              delay: index * 0.15,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ 
              scale: 1.1, 
              rotate: img.rotation + 5,
              zIndex: 10
            }}
            onClick={() => onNavigate('lu')}
          >
            <div className="h-[488.044px] w-[867.633px] rounded-[180px] overflow-hidden shadow-2xl">
              <img alt={`Shandong Dish ${index + 1}`} className="size-full object-cover" src={img.src} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Cantonese Cuisine Card
function CantoneseCard({ 
  image, 
  title, 
  description, 
  isFlipped, 
  delay = 0,
  onNavigate
}: { 
  image: string; 
  title: string; 
  description: string; 
  isFlipped?: boolean;
  delay?: number;
  onNavigate: (page: string) => void;
}) {
  return (
    <motion.div
      className="flex flex-col gap-4 sm:gap-5 md:gap-[20.111px] items-center w-full max-w-[300px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[960px] cursor-pointer"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
      onClick={() => onNavigate('yue')}
    >
      <motion.div
        className="relative overflow-hidden w-full"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      >
        <div className={`${isFlipped ? 'rotate-180 scale-y-[-100%]' : ''}`}>
          <div 
            className="h-[200px] sm:h-[300px] md:h-[400px] lg:h-[524.07px] w-full max-w-[250px] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[739.863px] mask-alpha mask-intersect mask-no-clip mask-no-repeat rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden shadow-xl"
            style={{ 
              maskImage: `url('${isFlipped ? imgImage20 : imgImage13}')`,
              maskSize: '740.608px 436.739px',
              maskPosition: 'center'
            }}
          >
            <img alt={title} className="size-full object-cover" src={image} />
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
      <div className="h-0 w-[100px] sm:w-[150px] md:w-[200px] lg:w-[297.64px] border-t-[2px] sm:border-t-[3px] md:border-t-[4px] border-white" />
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

// Cantonese Cuisine Section
function CantoneseSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const dishes = [
    {
      image: imgImage21,
      title: '广州菜',
      description: '广州菜又称广府菜（即广州府菜），是粤菜的代表，源自中原，取百家之长，烹调技艺多样善变',
      isFlipped: true
    },
    {
      image: imgImage19,
      title: '潮州菜',
      description: '潮州菜食材讲究、选料广博、做工精细、中西结合、质鲜味美、注重养生，着意追求色香味俱全，有中国最高端菜系之称',
      isFlipped: false
    },
    {
      image: imgImage22,
      title: '客家菜',
      description: '客家菜，如同客家语一样古老，是中华汉族饮食文化重要组成部分，是中原汉人迁徙南方定居下来后创造出一种新的饮食文化。客家菜可分为"山系""水系""散客菜"。',
      isFlipped: true
    },
  ];

  return (
    <div className="relative py-8 sm:py-12 md:py-16 lg:py-[100px]">
      <div className="flex justify-center mb-8 sm:mb-12 md:mb-[100px]">
        <SectionTitle title="粤" />
      </div>
      <div className="flex flex-col gap-8 sm:gap-12 md:gap-[100px] lg:gap-[200px] items-center px-4">
        {dishes.map((dish, index) => (
          <div key={dish.title} className="w-full flex justify-center">
            <CantoneseCard {...dish} delay={index * 0.2} onNavigate={onNavigate} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Huaiyang Cuisine Section
function HuaiyangSection() {
  const images = [
    { src: imgImage23, size: 'h-[329px] w-[439.285px]', position: 'left-[177px] top-[10302px]' },
    { src: imgImage24, size: 'h-[256px] w-[342px]', position: 'left-[225px] top-[10821px]' },
    { src: imgImage25, size: 'h-[419px] w-[559px]', position: 'left-[1290px] top-[10402px]' },
    { src: imgImage26, size: 'h-[301px] w-[401px]', position: 'left-[1181px] top-[10890px]' },
    { src: imgImage27, size: 'h-[739px] w-[986px]', position: 'left-[396px] top-[10302px]' },
  ];

  return (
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
  );
}

// Home Page Component
function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { scrollYProgress } = useScroll();
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ['#ffa97e', '#ffb68f', '#ffa97e', '#ffb68f', '#ffa97e', '#ffb68f']
  );

  return (
    <motion.div 
      className="bg-[#ffa97e] min-h-screen w-full overflow-hidden"
      style={{ backgroundColor }}
    >
      <Navigation currentPage="home" onNavigate={onNavigate} />
      <div className="pt-[64px] sm:pt-[170px]">
        <HeroSection />
        <SichuanSection onNavigate={onNavigate} />
        <ShandongSection onNavigate={onNavigate} />
        <CantoneseSection onNavigate={onNavigate} />
        <HuaiyangSection />
        <Footer />
      </div>
    </motion.div>
  );
}

// Main App Component
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  // Render different pages based on currentPage state
  if (currentPage === 'chuan') {
    return <ChuanPage onNavigate={handleNavigate} />;
  }
  
  if (currentPage === 'lu') {
    return <LuPage onNavigate={handleNavigate} />;
  }
  
  if (currentPage === 'yue') {
    return <YuePage onNavigate={handleNavigate} />;
  }
  
  if (currentPage === 'huaiyang') {
    return <HuaiyangPage onNavigate={handleNavigate} />;
  }

  return <HomePage onNavigate={handleNavigate} />;
}
