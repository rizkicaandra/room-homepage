import Image from 'next/image';

interface MenuProps {
  handleMenu: () => void;
  animationMenu: boolean;
}

const Menu = ({ handleMenu, animationMenu }: MenuProps) => {
  const menus = ['Home', 'Shop', 'About', 'Contact'];

  return (
    <div
      className={`h-full w-full ${animationMenu ? 'animate-fade-in' : 'animate-fade-out'} fixed top-0 left-0 z-10 bg-black/50`}
    >
      {/* nav */}
      <nav
        className={`animate ${animationMenu ? 'animate-slide-down' : 'animate-slide-up'} flex min-h-27.5 flex-row items-center justify-between bg-white px-6 md:px-16`}
      >
        <button
          className='cursor-pointer'
          type='button'
          aria-label='close'
          onClick={handleMenu}
        >
          <Image
            src={'/icon-close.svg'}
            width={20}
            height={20}
            alt={'icon-close'}
            className='h-4 w-4'
          />
        </button>

        <ul
          className={`text-preset-3-semibold flex flex-row items-center justify-center gap-7`}
        >
          {menus.map((menu) => (
            <a
              href={`#${menu.toLowerCase()}`}
              key={menu}
              className='lowercase active:opacity-50'
              aria-label={menu}
            >
              {menu}
            </a>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Menu;
