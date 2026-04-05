import { Link } from "wouter";
import { ArrowRight, Shield, Clock, Award, ChevronRight, Star, Phone, Wrench, Scissors, Settings } from "lucide-react";
import { products, testimonials } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const featuredCategories = [
  { name: "Gates", icon: "🚪", count: 3, href: "/products?category=Gates" },
  { name: "Grills", icon: "🔲", count: 4, href: "/products?category=Grills" },
  { name: "Railings", icon: "⬜", count: 2, href: "/products?category=Railings" },
  { name: "Custom Work", icon: "⚙️", count: 3, href: "/products?category=Custom+Work" },
];

const services = [
  {
    icon: <Wrench className="w-6 h-6 text-orange-500" />,
    title: "MIG & TIG Welding",
    description: "Professional MIG and TIG welding services for all types of metals including mild steel, stainless steel, and aluminium. High precision, clean welds."
  },
  {
    icon: <Scissors className="w-6 h-6 text-orange-500" />,
    title: "Metal Cutting",
    description: "Plasma cutting, angle grinder cutting, and hacksawing for all metal profiles. Accurate cuts as per your dimensions. Quick turnaround."
  },
  {
    icon: <Settings className="w-6 h-6 text-orange-500" />,
    title: "Custom Fabrication",
    description: "We fabricate custom structures from scratch based on your drawings or ideas. Gates, stands, frames, brackets — anything you need, we build it."
  },
  {
    icon: <Shield className="w-6 h-6 text-orange-500" />,
    title: "Powder Coating",
    description: "Premium powder coating and painting services. Long-lasting finish with rust protection. Available in all RAL colors and custom finishes."
  },
  {
    icon: <Clock className="w-6 h-6 text-orange-500" />,
    title: "On-Site Installation",
    description: "Our team visits your site for measurement, installation, and finishing. Clean work with no mess left behind. Site survey at no extra charge."
  },
  {
    icon: <Award className="w-6 h-6 text-orange-500" />,
    title: "Repair & Maintenance",
    description: "Existing gates, grills, or railings damaged? We handle repair, repainting, and strengthening. Quick service and durable repairs."
  },
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "2500+", label: "Projects Completed" },
  { value: "1200+", label: "Happy Customers" },
  { value: "100%", label: "Quality Guarantee" },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[85vh] flex items-center"
        style={{
          background: "linear-gradient(135deg, #111 0%, #1a1a1a 50%, #222 100%)"
        }}
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
              Hyderabad's Premier Fabrication Workshop
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Strong. Reliable.<br />
              <span className="text-orange-500">Custom Fabrication</span><br />
              Solutions.
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              From gates and grills to custom metal structures — we fabricate with precision, deliver on time, and stand by our quality. 15+ years of trusted craftsmanship.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Explore Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg border border-white/20 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="#f9fafb"/>
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Browse by Category</h2>
            <p className="text-gray-500 max-w-md mx-auto">Find the perfect fabrication solution for your home or business</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredCategories.map(cat => (
              <a
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-center p-6 rounded-xl border border-gray-200 hover:border-orange-400 hover:shadow-md transition-all duration-200 bg-white"
              >
                <span className="text-4xl mb-3">{cat.icon}</span>
                <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">{cat.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{cat.count} products</p>
                <ChevronRight className="w-4 h-4 text-orange-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
              <p className="text-gray-500">Our most popular fabrication products</p>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-orange-600 font-semibold text-sm hover:text-orange-700 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="inline-flex items-center gap-2 text-orange-600 font-semibold text-sm">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Services</h2>
            <p className="text-gray-500 max-w-md mx-auto">Complete fabrication services under one roof. Quality work, fair prices.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <div
                key={service.title}
                className="p-6 rounded-xl border border-gray-200 hover:border-orange-200 hover:shadow-md transition-all duration-200 bg-white"
              >
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 text-xs font-medium px-3 py-1.5 rounded-full mb-5">
                About Us
              </div>
              <h2 className="text-3xl font-bold mb-5">
                Crafting Metal. <span className="text-orange-500">Building Trust.</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Sai Fabrication was founded with a single mission: to provide the highest quality metal fabrication at honest prices. Based in Hyderabad's Nacharam industrial area, we've grown from a small workshop to a trusted name across Telangana.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                We specialize in residential and commercial gates, window grills, railings, and fully custom fabrication projects. Our team of skilled welders and fabricators takes pride in every joint, every weld, and every finished product.
              </p>
              <ul className="space-y-3">
                {[
                  "ISO-quality welding standards",
                  "All materials sourced from certified suppliers",
                  "Free site visit and measurement",
                  "10-year rust warranty on powder-coated products"
                ].map(point => (
                  <li key={point} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80" alt="Workshop" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square mt-8">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=80" alt="Fabrication work" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80" alt="Metal gate" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square mt-8">
                <img src="https://images.unsplash.com/photo-1562534080-06a2c5f0b1e0?w=500&q=80" alt="Railing" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">What Our Customers Say</h2>
            <p className="text-gray-500">Trusted by hundreds of homeowners and businesses across Hyderabad</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < t.rating ? "text-orange-400 fill-orange-400" : "text-gray-200 fill-gray-200"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-orange-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to Start Your Project?</h2>
          <p className="text-orange-100 mb-6">Get a free consultation and quote. We visit your site at no cost.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-orange-600 font-semibold px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Contact Us Now
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-700 border border-orange-400 transition-colors"
            >
              Browse Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
