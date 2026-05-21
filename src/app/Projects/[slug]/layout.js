import { createClient } from '@/utils/Superbase/client';

export async function generateMetadata({ params }) {
  const { slug } = params;
  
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
      title: `${game.ArName}`,
      description: game.Description | `تعرف على ${game.ArName}`,
      keywords: [game.ArName, game.EnName, game.Platform, "ألعاب", "تعريب"].filter(Boolean),
      openGraph: {
        title: game.ArName && game.ArName.length > 0 ? game.ArName : `مشروع ${game.EnName || 'غير معروف'}`,
        description: game.Description || `مشروع ${game.ArName}`,
        type: "website",
        images: game.Screenshot && game.Screenshot.length > 0 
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