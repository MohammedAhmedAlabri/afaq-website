'use client'
import React from "react";

export default function CardLayout() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Container */}
      <div className="relative h-[505px] w-[512px] overflow-hidden rounded-2xl bg-white shadow-lg">

        {/* Card 1 */}
        <div
          className="absolute top-0 left-0 h-[300px] w-full rounded-2xl flex items-center justify-center text-white font-bold text-xl transition-all duration-500 bg-cover bg-center shadow-md hover:h-[512px] hover:w-[512px] hover:top-0 hover:left-0 hover:z-10 hover:shadow-xl"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80')",
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 hover:pb-10">
            <div className="text-lg font-bold mb-1">Mountain View</div>
            <div className="text-sm opacity-0 max-h-0 transition-all duration-300 group-hover:opacity-100 group-hover:max-h-[100px]">
              Explore the breathtaking heights of natural wonders. These
              majestic mountains offer spectacular views and unforgettable
              experiences.
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          className="absolute top-[305px] left-0 h-[200px] w-[200px] rounded-2xl flex items-center justify-center text-white font-bold text-xl transition-all duration-500 bg-cover bg-center shadow-md hover:h-[512px] hover:w-[512px] hover:top-0 hover:left-0 hover:z-10 hover:shadow-xl"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80')",
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 hover:pb-10">
            <div className="text-lg font-bold mb-1">Calm Waters</div>
            <div className="text-sm opacity-0 max-h-0 transition-all duration-300 hover:opacity-100 hover:max-h-[100px]">
              Experience the serene beauty of this peaceful lake destination.
            </div>
          </div>
        </div>

        {/* Card 3 (special bottom-right hover behavior) */}
        <div
          className="absolute right-0 bottom-0 h-[280px] w-[305px] rounded-2xl flex items-center justify-center text-white font-bold text-xl transition-all duration-500 bg-cover bg-center shadow-md border-4 border-white hover:border-0 hover:h-[512px] hover:w-[512px] hover:right-0 hover:bottom-0 hover:z-10 hover:shadow-xl"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80')",
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 hover:pb-10">
            <div className="text-lg font-bold mb-1">Forest Journey</div>
            <div className="text-sm opacity-0 max-h-0 transition-all duration-300 hover:opacity-100 hover:max-h-[100px]">
              Discover the mysteries hidden within ancient forests.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}