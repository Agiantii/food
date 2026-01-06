import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import imgImage9 from "@/assets/2defe8063ec0bbd226dae2fdc6c106b02d9dbecb.png";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      className="fixed left-0 top-0 w-full z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={`bg-[#ff774e] h-16 md:h-[170px] transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
        <div className="container mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          <motion.div
            className="h-10 w-10 md:h-[149px] md:w-[174px] rounded-full md:rounded-[90px] overflow-hidden cursor-pointer"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('home')}
          >
            <img alt="Logo" className="size-full object-cover" src={imgImage9} />
          </motion.div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-4 lg:gap-6 font-['FangSong:Regular',sans-serif] text-[20px] lg:text-[48.718px] text-[#7d3a3a]">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.page}
                className={`flex justify-center items-center min-w-[80px] h-8 lg:w-[151.513px] lg:h-[38px] cursor-pointer ${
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
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            className="md:hidden bg-[#ff774e] py-4 px-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex flex-col gap-3 font-['FangSong:Regular',sans-serif] text-[20px] text-[#7d3a3a]">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.page}
                  className={`py-2 px-4 rounded-lg cursor-pointer ${
                    currentPage === item.page ? 'text-white bg-[#ed5126]' : 'text-[#7d3a3a]'
                  }`}
                  onClick={() => {
                    onNavigate(item.page);
                    setIsMenuOpen(false);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <p>{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
