"use client"; 
import React from "react";
import Image from "next/image";
import Link from "next/link";
 const galleryData = [
  {
    id: 1,
    title: "Brand Evolution Project",
    background_link: "/projects/brand-evolution.jpg",
    logo_link: "/logos/brand-evolution-logo.png",
    categories: ["Branding", "Strategy", "Design"],
    description: "Complete brand transformation for a modern enterprise"
  },
  {
    id: 2,
    title: "Digital Experience Platform",
    background_link: "/projects/digital-platform.jpg",
    logo_link: "/logos/platform-logo.png",
    categories: ["Development", "UI/UX", "Web"],
    description: "Interactive web platform with cutting-edge features"
  },
  {
    id: 3,
    title: "Sustainable Packaging",
    background_link: "/projects/eco-packaging.jpg",
    logo_link: "/logos/eco-logo.png",
    categories: ["Packaging", "Sustainability", "Design"],
    description: "Eco-friendly packaging solutions for retail brands"
  },
  {
    id: 4,
    title: "Mobile App Interface",
    background_link: "/projects/mobile-app.jpg",
    logo_link: "/logos/app-logo.png",
    categories: ["Mobile", "UI/UX", "Development"],
    description: "Intuitive mobile application design and development"
  },
  {
    id: 5,
    title: "Marketing Campaign",
    background_link: "/projects/campaign.jpg",
    logo_link: "/logos/campaign-logo.png",
    categories: ["Marketing", "Strategy", "Creative"],
    description: "Integrated marketing campaign across multiple channels"
  }
];
export default function Gallery({ Works }) {
  const works = Works || galleryData; 

  
  return (
    <div className="flex items-center justify-center px-4 py-12">
      <main className="w-full max-w-7xl flex flex-col items-center">
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 md:gap-5 sm:gap-4">
            {works && works.length > 0 ? (
              works.map((item) => (
                <div
                  key={item.id} // Use 'id' instead of 'post_id' since your Works component transforms it
                  className="group relative bg-gradient-to-br from-orange-800/50 to-orange-900/50 rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 active:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 aspect-[4/5] min-h-[280px] sm:min-h-[240px] md:min-h-[220px] lg:min-h-[200px]"
                >
                  <Link href={`/Works/${item.id}`} className="block"> {/* Use 'id' here too */}
                    {/* Background Image - only render if URL exists */}
                    {item.background_link && (
                      <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-50">
                        <Image
                          src={item.background_link}
                          alt={item.title}
                          fill
                          className="object-cover"
                          priority={item.id === 1}
                        />
                      </div>
                    )}

                    {/* Background overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 to-amber-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Centered Logo - only render if URL exists */}
                    {item.logo_link && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="transform transition-transform duration-300 group-hover:scale-175">
                          <Image
                            src={item.logo_link}
                            width={75}
                            height={75}
                            alt="Logo"
                            className="z-10"
                            priority
                          />
                        </div>
                      </div>
                    )}

                    {/* Content overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="text-white text-xl lg:text-lg md:text-base font-semibold mb-1">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {/* Updated categories display to work with the transformed data */}
                        {item.categories && Array.isArray(item.categories) &&
                          item.categories.map((category, index) => (
                            <span
                              key={index}
                              className="text-gray-300 text-sm lg:text-xs"
                            >
                              {category}
                              {index < item.categories.length - 1 && "  •  "}
                            </span>
                          ))}
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-white text-xl">
                No projects found
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
