export const metadata = {
  title: 'آفاق التعريب | المشاريع',
  description: 'فريق تعريب ألعاب محترف',
  keywords: ["تعريب", "آفاق التعريب", "عربي","آفاق","تعريب ألعاب","Afaq","Arabization Horizons","تعريب The wolf among us"],
  openGraph: {
    title: 'فريق آفاق التعريب',
    description: 'فريق تعريب ألعاب محترف',
    url: 'https://arhorizons.com/',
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
