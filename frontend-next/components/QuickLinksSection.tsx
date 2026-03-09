import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  {
    title: "About Us",
    description: "Find out more about Clive Sutton Ltd",
    href: "/about",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1400&auto=format&fit=crop"
  },
  {
    title: "Contact Us",
    description: "Find you nearest dealership",
    href: "/contact",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400&auto=format&fit=crop"
  },
  {
    title: "New Car Releases",
    description: "Register your interest at Clive Sutton Ltd",
    href: "/new-car-releases",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1400&auto=format&fit=crop"
  }
];

export default function QuickLinksSection() {
  return (
    <section className="relative w-full bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {quickLinks.map((item, index) => (
          <Link
            key={item.title}
            href={item.href}
            className={`group relative block h-[320px] overflow-hidden md:h-[420px] xl:h-[510px] ${
              index !== quickLinks.length - 1 ? "xl:border-r xl:border-white/10" : ""
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />

            <div className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            <div className="absolute bottom-6 left-6 z-10 pr-8 text-white md:bottom-7 md:left-8">
              <h3 className="text-[26px] font-light leading-none md:text-[36px]">{item.title}</h3>
              <p className="mt-2 text-[17px] leading-snug text-white/90 md:text-[18px]">{item.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div
        className="absolute right-0 top-1/2 hidden -translate-y-1/2 bg-white px-3 py-7 text-sm font-medium text-neutral-700 shadow-md xl:block"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        Quick Links
      </div>
    </section>
  );
}
