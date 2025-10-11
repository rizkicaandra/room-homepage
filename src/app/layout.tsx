import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Room Homepage',
  description: 'Room Homepage',
  icons: '/favicon-32x32.png',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossOrigin=''
        />
        <link
          href='https://fonts.googleapis.com/css2?family=League+Spartan:wght@100..900&display=swap'
          rel='stylesheet'
        />
      </head>
      <body className='font-sans antialiased'>{children}</body>
    </html>
  );
}
