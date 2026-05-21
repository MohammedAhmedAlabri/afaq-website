import "./globals.css";
export const metadata = {
  title: 'فريق آفاق التعريب',
  description: 'فريق تعريب ألعاب محترف',
  keywords: ['تعريب', 'ألعاب', 'Arabic games'],
  openGraph: {
    title: 'فريق آفاق التعريب',
    description: 'فريق تعريب ألعاب محترف',
    url: 'https://your-site.com',
    siteName: 'Afaq',
images: [
  {
    url: 'https://res.cloudinary.com/dwq2ww9oc/image/upload/w_1200,h_630,c_fill/v1779386166/banner_ntyzdg.webp',
    width: 1200,
    height: 630,
    alt: 'فريق آفاق التعريب',  // ← also add alt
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
