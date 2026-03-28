"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

const featuredCategories = [
  { name: "Sarees", description: "Timeless elegance in every drape", image: "https://cdn.shopify.com/s/files/1/0633/0128/8122/files/Vivaah_Pattu.jpg?v=1746688766" },
  { name: "Salwar Suits", description: "Comfort meets tradition", image: "https://cdn.sareeka.com/image/cache/data2023/faux-georgette-embroidered-yellow-designer-salwar-kameez-267212-1000x1375.jpg" },
  { name: "Lehengas", description: "Grand occasions, grander outfits", image: "https://www.ajmerafashion.com/uploaded-files/product-images/thumbs/Manish-Malhotra-Bridal-Lehenga-New-Collection-%E2%80%93-Luxurious-Bridal-Couture-by-Ajmera-Fashion-Limited-1-thumbs-600X825.jpg" },
  { name: "Kurtis", description: "Everyday grace and charm", image: "https://assets.ajio.com/medias/sys_master/root/20240813/eFfZ/66bb52676f60443f310518ec/-473Wx593H-443048114-beige-MODEL.jpg" },
  { name: "Western Wear", description: "Bold, modern, and chic", image: "https://m.media-amazon.com/images/I/71YaPA1nJYL._AC_UY1100_.jpg" },
  { name: "Gowns", description: "Steal the spotlight", image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/35547709/2025/7/14/e711e2fa-9025-4022-9235-cdbdb1db8bae1752479133571-MADHURAM-Floral-Printed-Dress-with-Hand-Embroidered-Detail-3-1.jpg" },
];

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "ISO 9001:2015 Certified",
    desc: "Quality management system ensuring consistent excellence in every product we deliver.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: "Handpicked Collections",
    desc: "Every piece is carefully curated to bring you the finest in women's fashion.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "Trusted Since 2021",
    desc: "A registered MSME enterprise serving customers with dedication and trust.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: "Indian & Western",
    desc: "From traditional sarees to modern dresses — we have it all under one roof.",
  },
];

const stats = [
  { number: "500+", label: "Happy Customers" },
  { number: "1000+", label: "Products Available" },
  { number: "50+", label: "Fabric Varieties" },
  { number: "5+", label: "Years of Trust" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Jalandhar",
    text: "The quality of sarees I got from MS Traders is absolutely stunning. The fabric is premium and the designs are beautiful. Highly recommended!",
  },
  {
    name: "Gurpreet Kaur",
    location: "Amritsar",
    text: "I ordered Punjabi suits for my wedding functions and they were perfect. Great quality at reasonable prices. Will definitely order again.",
  },
  {
    name: "Anita Verma",
    location: "Ludhiana",
    text: "From kurtis to lehengas, everything I have purchased from MS Traders has been top-notch. Their collection is truly impressive.",
  },
];

const particles = [
  { top: 8, left: 12 }, { top: 22, left: 75 }, { top: 35, left: 40 },
  { top: 15, left: 55 }, { top: 48, left: 20 }, { top: 62, left: 85 },
  { top: 75, left: 30 }, { top: 88, left: 60 }, { top: 42, left: 90 },
  { top: 55, left: 5 },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-2xl blur-decoration" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/10 rounded-full blur-2xl blur-decoration" />
          {particles.map((pos, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gold/30 rounded-full particle"
              style={{
                top: `${pos.top}%`,
                left: `${pos.left}%`,
                "--dur": `${3 + (i % 4) * 0.5}s`,
                "--delay": `${(i % 5) * 0.4}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pb-20 hero-fade-in">
          <p className="text-gold-light/80 font-body text-sm tracking-[0.4em] uppercase mb-6">
            Welcome to
          </p>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-heading font-bold text-white mb-6">
            MS <span className="text-gold">TRADERS</span>
          </h1>
          <div className="w-[120px] h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-white/70 font-body font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover the finest collection of women&apos;s clothing — from timeless Indian traditions to contemporary Western styles. Elegance, quality, and fashion, all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="group relative px-8 py-4 bg-gold text-primary-dark font-body font-semibold text-sm tracking-wide rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]">
              <span className="relative z-10">Explore Collections</span>
              <div className="absolute inset-0 bg-gold-light transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-white/30 text-white font-body font-medium text-sm tracking-wide rounded-full hover:bg-white/10 hover:border-gold transition-all duration-300">
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Scroll indicator — CSS only */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-1.5 bg-gold rounded-full scroll-dot" />
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-16 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <p className="text-4xl sm:text-5xl font-heading font-bold text-gold mb-2">
                    {stat.number}
                  </p>
                  <p className="text-sm font-body text-white/60 tracking-wide uppercase">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Our Collections</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-4">
              Explore by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-charcoal/50 font-body max-w-xl mx-auto mt-4">
              Whether you&apos;re dressing for a wedding, a festival, or everyday elegance — we have the perfect outfit waiting for you.
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-6" />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((category, index) => (
              <AnimatedSection key={category.name} delay={index * 0.08}>
                <Link href="/products" className="group block">
                  <div className="relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-300 border border-rose/50">
                    <div className="aspect-[4/5] relative overflow-hidden bg-soft-gray">
                      {category.image.startsWith("http") ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="absolute inset-0 placeholder-shimmer flex items-center justify-center">
                          <p className="text-xs text-accent/60 font-body">Add Image</p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                        <span className="text-white font-body text-sm tracking-wide flex items-center gap-2">
                          View Collection
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-heading font-semibold text-charcoal group-hover:text-primary transition-colors duration-300">{category.name}</h3>
                      <p className="text-sm font-body text-charcoal/60 mt-1">{category.description}</p>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-body font-medium text-sm rounded-full hover:bg-primary hover:text-white transition-all duration-300"
            >
              View All Categories
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-rose/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 blur-decoration" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-blush/30 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 blur-decoration" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Why MS Traders</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-4">
              Quality You Can <span className="gradient-text">Trust</span>
            </h2>
            <p className="text-charcoal/50 font-body max-w-xl mx-auto mt-4">
              We don&apos;t just sell clothes — we deliver confidence, elegance, and a promise of quality backed by international certification.
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-6" />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.1}>
                <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-white to-cream border border-rose/30 hover:border-gold/50 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center text-primary">{feature.icon}</div>
                  <h3 className="text-lg font-heading font-semibold text-charcoal mb-3">{feature.title}</h3>
                  <p className="text-sm font-body text-charcoal/60 leading-relaxed">{feature.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What Our Customers Say */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Testimonials</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-4">
              What Our Customers <span className="gradient-text">Say</span>
            </h2>
            <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto" />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.1}>
                <div className="p-8 rounded-2xl bg-white border border-rose/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative">
                  <div className="absolute top-4 right-6 text-6xl font-heading text-gold/15 leading-none">&ldquo;</div>
                  <p className="text-charcoal/70 font-body text-sm leading-relaxed mb-6 relative z-10">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 flex items-center justify-center">
                      <span className="text-sm font-heading font-bold text-primary">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-body font-semibold text-charcoal">{testimonial.name}</p>
                      <p className="text-xs font-body text-charcoal/40">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Our Promise</p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-6">
                Fashion That Speaks <span className="gradient-text">Your Language</span>
              </h2>
              <div className="space-y-4 text-charcoal/60 font-body leading-relaxed">
                <p>
                  At MS Traders, we understand that every woman has her own unique style. That&apos;s why
                  our collection spans across cultures and occasions — from the rich heritage of Indian
                  textiles to the bold confidence of Western fashion.
                </p>
                <p>
                  Every piece in our collection goes through rigorous quality checks as part of our
                  ISO 9001:2015 certified process. We source fabrics from trusted suppliers and ensure
                  that every stitch, print, and embellishment meets our high standards.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                {["Premium Fabrics", "Quality Checked", "Latest Trends", "All Sizes"].map((tag) => (
                  <span key={tag} className="px-4 py-2 text-xs font-body font-medium text-primary bg-primary/5 border border-primary/15 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-rose/50">
                  <img src="https://cdn.shopify.com/s/files/1/0633/0128/8122/files/Vivaah_Pattu.jpg?v=1746688766" alt="Traditional saree" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-rose/50 mt-8">
                  <img src="https://www.ajmerafashion.com/uploaded-files/product-images/thumbs/Manish-Malhotra-Bridal-Lehenga-New-Collection-%E2%80%93-Luxurious-Bridal-Couture-by-Ajmera-Fashion-Limited-1-thumbs-600X825.jpg" alt="Designer lehenga" className="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white mb-6">
              Ready to Elevate Your <span className="text-gold">Wardrobe</span>?
            </h2>
            <p className="text-lg text-white/70 font-body mb-10 max-w-2xl mx-auto">
              Browse our complete collection of Indian and Western women&apos;s wear. Quality fabric, stunning designs, and unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products" className="inline-block px-10 py-4 bg-gold text-primary-dark font-body font-semibold text-sm tracking-wide rounded-full hover:bg-gold-light hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300">
                Shop All Products
              </Link>
              <a href="tel:+919888118677" className="inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-white/30 text-white font-body font-medium text-sm tracking-wide rounded-full hover:bg-white/10 hover:border-gold transition-all duration-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call Now
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
