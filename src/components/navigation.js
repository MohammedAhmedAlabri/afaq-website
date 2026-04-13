'use client'
import { useState, useEffect } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import logo from '../../public/pics/logo.png'
import Image from 'next/image'
import Section from './Section'
import Link from 'next/link'
const navigation = [
  { name: 'الصفحة الرئيسية', href: '/' },
  { name: 'المشاريع', href: '/Projects' },
  { name: 'من نحن', href: '/Aboutus' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Section id="navigation" background="transparent" padding="sm" containerSize="full" className="relative z-50" dir="rtl"> 
      <header className={`backdrop-blur-xl bg-[#234C6A] fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-0' : 'py-2'
      }`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 sm:p-6 lg:px-8" aria-label="Global">
          {/* Right side - Navigation Links (Desktop) */}
          <div className="flex flex-1 justify-start">
            <div className="hidden lg:flex lg:gap-x-8">
{navigation.map((item) => (
  <Link 
    key={item.name} 
    href={item.href} 
    className={`font-semibold leading-6 text-white hover:text-[#D2C1B6] transition-all duration-300 ${
      isScrolled ? 'text-sm lg:text-base' : 'text-lg lg:text-lg'
    }`}
  >
    {item.name}
  </Link>
))}
            </div>
            
            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                type="button"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white hover:bg-white/10 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span className="sr-only">فتح القائمة الرئيسية</span>
                {mobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Center - Logo */}
          <div className="flex justify-center">
            <Link href="/" className="-m-1.5">
              <Image
                className={`w-auto transition-all duration-300 hover:scale-140  ${
                  isScrolled ? 'h-6 sm:h-10' : 'h-10 sm:h-14'
                }`}
                src={logo}
                alt="شعار الشركة"
                priority
              />
            </Link>
          </div>

          {/* Left side - Contact Link (Desktop) */}
          <div className="flex flex-1 justify-end">
            <Link 
                        href="/Aboutus#contact"
              className={`hidden sm:block font-semibold leading-6 text-white hover:text-[#D2C1B6] transition-all duration-300 ${
                isScrolled ? 'text-sm lg:text-base' : 'text-sm lg:text-lg'
              }`}
            >
              تواصل معنا <span aria-hidden="true">&larr;</span>
            </Link>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <>
              {/* Backdrop */}
              <div 
                className="fixed inset-0 bg-black bg-opacity-25 lg:hidden z-40"
                onClick={() => setMobileMenuOpen(false)}
              />
              
              {/* Menu */}
              <div className="absolute top-full left-4 right-4 mt-2 lg:hidden z-50">
                <div className="rounded-lg shadow-xl bg-[#061826]/80 backdrop-blur-md border border-white/10 overflow-hidden">
                  <div className="py-2">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-3 text-base font-medium text-white hover:bg-white/10 transition-colors border-b border-white/5 last:border-b-0"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                    <div className="border-t border-white/10 mt-2 pt-2">
                      <Link
                        href="/Aboutus#contact"
                        className="block px-4 py-3 text-base font-medium text-[#D2C1B6] hover:bg-white/10 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        تواصل معنا
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </nav>
      </header>
    </Section>
  )
}
