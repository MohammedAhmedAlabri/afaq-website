'use client';
import React from "react";
import Navbar from '@/components/navigation';
import Section from '@/components/Section';
import ProjectsGallery from "@/components/Gallery";
const GAMES = [
  {
    title: "Cyberpunk 2077",
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c44367f",
  },
  {
    title: "Red Dead Redemption 2",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  },
  {
    title: "Elden Ring",
    image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "Cyberpunk 2077",
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c44367f",
  },
  {
    title: "Red Dead Redemption 2",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  },
  {
    title: "Elden Ring",
    image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
  {
    title: "God of War",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
];


export default function Homepage() {

  return (
    <>
<div className="bm bg-white w-full" dir="rtl" lang="ar">
  <div className="flex flex-col px-4 sm:px-8 py-6">
          <Navbar />
          <Section id="featured" background="transparent" padding="sm" containerSize="full" className="">
            <h1 className="text-4xl font-bold text-black text-center">تعريباتنا</h1>
          </Section>
          {/* Search Bar */}
          <Section id="featured" background="transparent" padding="none" containerSize="full" className="">
            <div className="bg-slate-800/30 backdrop-blur-md rounded-2xl p-6 mb-4 border border-slate-700/50 flex-shrink-0">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex-1 w-full md:max-w-md">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="ابحث عن مشروع..."
                      className="w-full px-4 py-3 pr-12 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>
                  <Section id="featured" background="transparent" padding="none" containerSize="full" className="">  
<ProjectsGallery />
          </Section>

          </div>

        </div>
    </>
  );
}