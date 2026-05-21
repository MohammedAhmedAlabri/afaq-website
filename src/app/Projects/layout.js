export const metadata = {
  title: 'فريق آفاق التعريب | المشاريع',
  description: 'فريق تعريب ألعاب محترف',
  keywords: ['تعريب', 'ألعاب', 'Arabic games'],
  openGraph: {
    title: 'فريق آفاق التعريب',
    description: 'فريق تعريب ألعاب محترف',
    url: 'https://your-site.com',
    siteName: 'Afaq',
    images: [
      {
        url: 'https://res.cloudinary.com/dwq2ww9oc/image/upload/v1779386166/banner_ntyzdg.webp',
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
