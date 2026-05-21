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
        icon: game.Logo,          // browser tab favicon
        apple: game.Logo,         // iOS home screen icon
      },
      keywords: [game.ArName, game.EnName, game.Platform, "ألعاب", "تعريب"].filter(Boolean),
      openGraph: {
        title: game.ArName && game.Name,
        description: game.Description || `مشروع ${game.ArName}`,
        type: "website",
        images: game.Cardbackground && game.Cardbackground.length > 0 
          ? [{ url: Array.isArray(game.Screenshot) ? game.Screenshot[0] : game.Screenshot }]
          : [],
      },
      twitter: {
        card: "summary_large_image",
        title: game.ArName,
        description: game.Description,
      },
    };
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