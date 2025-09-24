import "./globals.css";
const navigationLinks = [
  { name: 'الصفحة الرئيسية', href: '/', current: true },
  { name: 'مشاريعنا', href: '/', current: false },
  { name: 'من نحن', href: '/', current: false },
  { name: 'تواصل معنا', href: '/', current: false }
]
import Splashscreen from "@/components/Splashscreen";
export default function Layout({ children }) {
  return (
    <html>
      <body className="">
        <Splashscreen>
                    {children}
        </Splashscreen>
      </body>
    </html>
  );
}
