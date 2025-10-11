import Image from 'next/image';
import Shop from './Shop';

interface HeroBannerProps {
  slider: number;
  direction: 'left' | 'right';
  keyboardActive: boolean;
  handlePrev: () => void;
  handleNext: () => void;
  handleMenu: () => void;
}

const HeroBanner = ({
  slider,
  direction,
  keyboardActive,
  handlePrev,
  handleNext,
  handleMenu,
}: HeroBannerProps) => {
  const menus = ['Home', 'Shop', 'About', 'Contact'];
  const getAnimationClass = () => {
    if (direction === 'left') return 'animate-slide-left';
    else return 'animate-slide-right';
  };

  return (
    <section className='flex flex-col items-center justify-center lg:w-full lg:max-w-360 lg:flex-row'>
      <div className='relative h-100 w-full max-w-212 lg:h-133.5'>
        {/* nav logo */}
        <div className={`h-full w-full object-cover`}>
          <Image
            src={`/mobile-image-hero-${slider}.jpg`}
            width={500}
            height={500}
            alt='mobile-image-hero'
            className={`block h-full w-full md:hidden ${getAnimationClass()}`}
            priority
            key={`mobile-${slider}`}
          />

          <Image
            src={`/desktop-image-hero-${slider}.jpg`}
            width={768}
            height={400}
            alt='mobile-image-hero'
            className={`h-full w-192 ${getAnimationClass()} hidden object-cover md:block lg:w-212`}
            priority
            key={`desktop-${slider}`}
          />
        </div>

        <nav className='absolute top-12 left-6 md:top-12 md:left-16'>
          <div className='flex w-full min-w-48.75 items-center justify-between md:min-w-87.5'>
            <button
              type='button'
              aria-label='hamburger-menu'
              className='cursor-pointer hover:opacity-60 lg:hidden'
              onClick={handleMenu}
            >
              <Image
                src={'/icon-hamburger.svg'}
                width={20}
                height={14}
                alt='hamburger-menu'
                className='h-3.5 w-5'
              />
            </button>

            <Image
              src={'/logo.svg'}
              width={100}
              height={100}
              alt='logo'
              className='h-3.5 w-15'
            />

            <ul className='text-preset-3-semibold hidden flex-row items-center justify-center gap-6 text-white lowercase lg:flex'>
              {menus.map((menu, index) => (
                <li key={index} className='cursor-pointer hover:opacity-60'>
                  <a>{menu}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className='absolute right-0 bottom-0 flex flex-row items-center justify-center lg:-right-39.75'>
          <button
            type='button'
            aria-label='angle-left'
            className={`hover:bg-grey-800 active:bg-grey-800 ${keyboardActive && direction === 'left' ? 'bg-grey-800' : ''} flex h-14 w-14 cursor-pointer items-center justify-center bg-black transition-colors md:h-20 md:w-20`}
            onClick={handlePrev}
          >
            <Image
              src={'/icon-angle-left.svg'}
              width={12}
              height={24}
              alt='angle-left'
              className='h-4 w-2 md:h-6 md:w-3'
            />
          </button>

          <button
            type='button'
            aria-label='angle-right'
            className={`hover:bg-grey-800 active:bg-grey-800 flex h-14 w-14 md:h-20 md:w-20 ${keyboardActive && direction === 'right' ? 'bg-grey-800' : ''} cursor-pointer items-center justify-center bg-black transition-colors`}
            onClick={handleNext}
          >
            <Image
              src={'/icon-angle-right.svg'}
              width={12}
              height={24}
              alt='angle-right'
              className='h-4 w-2 md:h-6 md:w-3'
            />
          </button>
        </div>
      </div>

      {/* shop */}
      <Shop slider={slider} direction={direction} />
    </section>
  );
};

export default HeroBanner;
