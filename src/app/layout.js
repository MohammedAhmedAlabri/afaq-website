import "./globals.css";
export const metadata = {
  title: 'فريق آفاق التعريب',
  description: 'Arabic game localization team',
  keywords: ['تعريب', 'ألعاب', 'Arabic games'],
  openGraph: {
    title: 'فريق آفاق التعريب',
    description: 'Arabic game localization team',
    url: 'https://your-site.com',
    siteName: 'Afaq',
    images: [
      {
        url: '../../public/pics/banner.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function Layout({ children }) {
  return (
    <html>
      <body className="">
                    {children}
      </body>
    </html>
  );
}
