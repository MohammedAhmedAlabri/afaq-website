import Image from "next/image";

export default function ProjectCard({ items = [], limit = null }) {
  const displayItems = limit ? items.slice(0, limit) : items;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayItems.map((item, idx) => (
        <div
          key={item.id || idx}
          className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-3xl"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <Image
              src={item.backgroundImage || item.image}
              alt={item.title}
              fill
              className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              priority={idx === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-blue-900/50"></div>
          </div>

          {/* Content Layer */}
          <div className="relative z-10 p-6 h-96 flex flex-col justify-between">
            {/* Header with Logo and Featured Badge */}
            <div className="flex justify-between items-start">
              <Image
                src={item.logo}
                alt={`${item.title} Logo`}
                width={100}
                height={64}
                className="w-auto opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                priority={idx === 0}
              />
              {item.featured && (
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                  مميز
                </span>
              )}
            </div>

            {/* Bottom Content */}
            <div className="space-y-3">
              <div className="text-right">
                <h3 className="text-xl font-bold text-white mb-2 transition-colors duration-300 truncate text-center" dir="ltr">
                  {item.title}
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed text-center" >
                  {item.description}
                </p>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="bg-blue-700 text-white px-2 py-1 rounded text-xs">
                  {item.category}
                </span>
                <span className="text-blue-200 font-mono">
                  {item.date}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
