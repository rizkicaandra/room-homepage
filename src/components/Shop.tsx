import Image from 'next/image';

interface AboutProps {
  slider: number;
  direction: 'left' | 'right';
}

const Shop = ({ slider, direction }: AboutProps) => {
  const abouts = [
    {
      title: 'Discover innovative ways to decorate',
      desc: `We provide unmatched quality, comfort, and style for property owners across the country. 
  Our experts combine form and function in bringing your vision to life. Create a room in your 
  own style with our collection and make your property a reflection of you and what you love.`,
    },
    {
      title: 'We are available all across the globe',
      desc: `With stores all over the world, it's easy for you to find furniture for your home or place of business. 
  Locally, we’re in most major cities throughout the country. Find the branch nearest you using our 
  store locator. Any questions? Don't hesitate to contact us today.`,
    },
    {
      title: 'Manufactured with the best materials',
      desc: `Our modern furniture store provide a high level of quality. Our company has invested in advanced technology 
        to ensure that every product is made as perfect and as consistent as possible. With three decades of 
        experience in this industry, we understand what customers want for their home and office.`,
    },
  ];

  const getAnimationClass = () => {
    if (direction === 'left') return 'animate-slide-left';
    else return 'animate-slide-right';
  };

  return (
    <div
      className={`flex min-h-106.5 flex-col items-center justify-center gap-8 ${getAnimationClass()} overflow-hidden lg:gap-6 lg:px-23`}
      key={`${slider}-${direction}`}
    >
      <div className='animate-fade-in-up flex max-w-77.75 flex-col gap-4 md:max-w-160'>
        <h1 className='text-preset-2 md:text-preset-1 text-black'>
          {abouts[slider - 1].title}
        </h1>
        <p className='text-preset-3-medium text-grey-500'>
          {abouts[slider - 1].desc}
        </p>
      </div>

      <div
        className='animate-fade-in-up flex w-full max-w-77.75 items-center justify-between md:max-w-160 md:justify-start md:gap-6'
        style={{ animationDelay: '0.2s' }}
      >
        <span className='text-preset-4 md:text-preset-3-medium leading-3 text-black'>
          SHOP NOW
        </span>

        <Image
          src={'/icon-arrow.svg'}
          width={24}
          height={24}
          alt={'icon-arrow'}
          className='h-3 w-13.5'
        />
      </div>
    </div>
  );
};

export default Shop;
