'use client';
import HeroBanner from '@/components/HeroBanner';
import Menu from '@/components/Menu';
import { useEffect, useState } from 'react';
import About from '@/components/About';

export default function Home() {
  const [slider, setSlider] = useState(1);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [keyboardActive, setKeyboardActive] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [animationMenu, setAnimationMenu] = useState(false);

  const handleMenu = () => {
    setAnimationMenu(!animationMenu);
    setTimeout(() => {
      setMenuOpen(!isMenuOpen);
    }, 300);
  };

  const handlePrev = () => {
    setDirection('left');
    setSlider((prev) => {
      return prev === 1 ? 3 : prev - 1;
    });
  };

  const handleNext = () => {
    setDirection('right');
    setSlider((prev) => {
      return prev === 3 ? 1 : prev + 1;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setKeyboardActive(true);
        handlePrev();
        setTimeout(() => setKeyboardActive(false), 200);
      }
      if (e.key === 'ArrowRight') {
        setKeyboardActive(true);
        handleNext();
        setTimeout(() => setKeyboardActive(false), 200);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className='flex flex-col items-center justify-center overflow-hidden'>
      {/* menu */}
      {isMenuOpen && (
        <Menu handleMenu={handleMenu} animationMenu={animationMenu} />
      )}

      {/* hero banner */}
      <HeroBanner
        slider={slider}
        handlePrev={handlePrev}
        handleNext={handleNext}
        direction={direction}
        keyboardActive={keyboardActive}
        handleMenu={handleMenu}
      />

      {/* about */}
      <About />
    </div>
  );
}
