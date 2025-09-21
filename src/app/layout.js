import "./globals.css";
import MinimalNavbar from "./components/navigation";
const navigationLinks = [
  { name: 'الصفحة الرئيسية', href: '/', current: true },
  { name: 'مشاريعنا', href: '/', current: false },
  { name: 'من نحن', href: '/', current: false },
  { name: 'تواصل معنا', href: '/', current: false }
]

export default function Layout({ children }) {
  return (
    <html>
      <body className="">
        <MinimalNavbar />
          {children}
      </body>
    </html>
  );
}
