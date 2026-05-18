import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import StoreProvider from '@/store/StoreProvider';
import AuthInitializer from '@/components/auth/AuthInitializer';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: {
    default: 'Первая оптика — очки и контактные линзы',
    template: '%s | Первая оптика',
  },
  description: 'Интернет-магазин очков, контактных линз и аксессуаров. Запись на проверку зрения онлайн.',
  icons: {
    icon: '/logo.jpg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-gray-50 antialiased`}>
        <StoreProvider>
          <AuthInitializer />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
