import { Inter, Source_Serif_4 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import { conference } from '@/data/site';

const inter = Inter({ subsets: ['latin'] });
const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif' });

export const metadata = {
  metadataBase: new URL(conference.url),
  title: { default: 'CIDSSE 2027 | IEEE Conference, Dhaka', template: '%s | CIDSSE 2027' },
  description: 'International Conference on Computational Intelligence, Data Science and Software Engineering, 13–14 November 2027, Daffodil Smart City, Savar, Dhaka.',
  openGraph: { title: 'CIDSSE 2027', description: '13–14 November 2027 · Daffodil Smart City, Savar, Dhaka' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${serif.variable}`}>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}