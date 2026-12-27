import { Providers } from '@/ui/components/Providers';
import type { Metadata } from 'next';
import { inter } from '../ui/fonts';
import '../ui/globals.css';

export const metadata: Metadata = {
  title: 'FerRiv3ra',
  description: 'Full Stack mobile developer portfolio',
  authors: [{ url: 'https://github.com/FerRiv3ra' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#121212]`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
