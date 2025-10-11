import Image from 'next/image';

const About = () => {
  return (
    <div className='flex w-full flex-col items-center justify-center gap-12 lg:max-w-360 lg:flex-row lg:justify-start'>
      <div className='h-full w-94 object-cover md:w-192 lg:max-w-105'>
        <Image
          src='/image-about-dark.jpg'
          alt='about-dark'
          width={768}
          height={300}
          className='h-full w-94 md:hidden lg:block lg:w-105 lg:object-cover'
        />

        <Image
          src='/tablet-about-dark.png'
          alt='about-dark'
          width={768}
          height={300}
          className='hidden h-full w-192 md:block lg:hidden'
        />
      </div>

      <div className='flex max-w-77.75 flex-col items-start justify-center gap-4 md:max-w-160 lg:max-w-121'>
        <h3 className='text-preset-4 md:text-preset-3-bold font-bold tracking-[6px] uppercase md:tracking-[7px]'>
          About Our Furniture
        </h3>
        <p className='text-preset-3-medium text-grey-500'>
          Our multifunctional collection blends design and function to suit your
          individual taste. Make each room unique, or pick a cohesive theme that
          best express your interests and what inspires you. Find the furniture
          pieces you need, from traditional to contemporary styles or anything
          in between. Product specialists are available to help you create your
          dream space.
        </p>
      </div>

      <div className='h-full w-94 object-cover md:w-192'>
        <Image
          src='/image-about-light.jpg'
          alt='about-light'
          width={450}
          height={300}
          className='h-full w-94 md:hidden lg:block lg:w-110 lg:object-cover'
        ></Image>

        <Image
          src='/tablet-about-light.png'
          alt='about-light'
          width={450}
          height={300}
          className='hidden h-full w-192 md:block lg:hidden'
        ></Image>
      </div>
    </div>
  );
};

export default About;
