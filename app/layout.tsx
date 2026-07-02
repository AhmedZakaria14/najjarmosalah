import type {Metadata} from 'next';
import { Tajawal } from 'next/font/google';
import './globals.css';

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
});

export const metadata: Metadata = {
  title: 'مقاول نجار مسلح بالرياض | 0553561373',
  description: 'أفضل نجار مسلح في الرياض لتنفيذ كافة أعمال النجارة المسلحة، قواعد، ميد، أعمدة، أسقف. تواصل معنا الآن.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="font-[family-name:var(--font-tajawal)] antialiased bg-slate-50 text-slate-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
