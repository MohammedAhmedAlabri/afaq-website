import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import logo from '../../../public/pics/logo.png'
import Image from 'next/image'

const navigation = [
  { name: 'الصفحة الرئيسية', href: '#' },
  { name: 'المشاريع', href: '#' },
  { name: 'من نحن', href: '#' },
]

export default function MinimalNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-[#061826]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex flex-1">
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className="text-lg font-semibold leading-6 text-white">
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
        <a href="#" className="-m-1.5 p-1.5">
          <Image
            className="h-8 w-auto"
            src={logo}
            alt=""
          />
        </a>
        <div className="flex flex-1 justify-end">
          <a href="#" className="text-sm font-semibold leading-6 text-white">
            تواصل معنا <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </nav>
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full max-w-xs overflow-y-auto bg-[#061826] px-6 py-6 shadow-xl transition-transform duration-300 ease-in-out">
          <div className="flex items-center justify-between mb-8">
            <button
              type="button"
              className="rounded-md p-2.5 text-white hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
            <a href="#" className="block">
              <Image
                className="h-8 w-auto"
                src={logo}
                alt="آفاق التعريب"
                priority
              />
            </a>
          </div>
          
          <nav className="space-y-6">
            <div className="space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block w-full rounded-lg px-4 py-3 text-lg font-medium text-white hover:bg-white/10 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="border-t border-white/10 pt-6">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-base font-semibold text-[#061826] hover:bg-white/90 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                تواصل معنا
                <span aria-hidden="true">←</span>
              </a>
            </div>
          </nav>
        </Dialog.Panel>
      </Dialog>
    </header>
  )
}
