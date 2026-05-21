import { createClient } from '@/utils/Superbase/client';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  
  try {
    const supabase = createClient();
    const { data: game, error } = await supabase
      .from("Projects")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !game) {
      return {
        title: "مشروع غير موجود",
        description: "المشروع المطلوب غير متاح",
      };
    }

return {
  title: game.ArName,
  description: game.Description || `تعرف على ${game.ArName}`,
  icons: {
    icon: Array.isArray(game.Logo) ? game.Logo[0] : game.Logo,
    apple: Array.isArray(game.Logo) ? game.Logo[0] : game.Logo,
  },
  keywords: [game.ArName, game.EnName, game.Platform, "ألعاب", "تعريب"].filter(Boolean),
  openGraph: {
    title: `${game.ArName} | ${game.EnName}`,
    description: game.Description || `مشروع ${game.ArName}`,
    type: "website",
    images: game.Logo
      ? [
          {
            url: Array.isArray(game.Logo) ? game.Logo[0] : game.Logo,
            width: 1200,
            height: 630,
            alt: `${game.ArName} | ${game.EnName}`,
          },
        ]
      : [],
  },
  twitter: {
    card: "summary_large_image",
    title: `${game.ArName} | ${game.EnName}`,
    description: game.Description || `مشروع ${game.ArName}`,
    images: game.Logo
      ? [Array.isArray(game.Logo) ? game.Logo[0] : game.Logo]
      : [],
  },
}
  } catch (error) {
    return {
      title: "خطأ في التحميل",
      description: "حدث خطأ أثناء جلب بيانات المشروع",
    };
  }
}

export default function Layout({ children }) {
  return children;
}