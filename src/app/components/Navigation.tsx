import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import imgImage9 from "figma:asset/2defe8063ec0bbd226dae2fdc6c106b02d9dbecb.png";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: '首页', page: 'home' },
    { label: '川菜', page: 'chuan' },
    { label: '鲁菜', page: 'lu' },
    { label: '粤菜', page: 'yue' },
    { label: '淮扬菜', page: 'huaiyang' }
  ];

  return (
    <motion.div
      className="fixed left-0 top-0 w-[1920px] z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={`bg-[#ff774e] h-[170px] transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
        <motion.div
          className="absolute left-[72px] top-[10px] h-[149px] w-[174px] rounded-[90px] overflow-hidden cursor-pointer"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('home')}
        >
          <img alt="Logo" className="size-full object-cover" src={imgImage9} />
        </motion.div>
        <div className="absolute left-[1187px] top-[77px] flex gap-[9.744px] font-['FangSong:Regular',sans-serif] text-[48.718px] text-[#7d3a3a]">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.page}
              className={`flex justify-center items-center w-[151.513px] h-[38px] cursor-pointer ${
                currentPage === item.page ? 'text-white' : ''
              }`}
              onClick={() => onNavigate(item.page)}
              whileHover={{ scale: 1.1, color: '#ffffff' }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <p className="leading-[normal]">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
