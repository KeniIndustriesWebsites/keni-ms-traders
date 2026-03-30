"use client";

import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

const categories = [
  {
    id: "indian",
    label: "Indian Wear",
    items: [
      { name: "Sarees", description: "Banarasi, Silk, Cotton, Chiffon, Georgette & more", image: "https://cdn.shopify.com/s/files/1/0633/0128/8122/files/Vivaah_Pattu.jpg?v=1746688766" },
      { name: "Salwar Suits", description: "Anarkali, Palazzo, Patiala, Churidar sets", image: "https://cdn.sareeka.com/image/cache/data2023/faux-georgette-embroidered-yellow-designer-salwar-kameez-267212-1000x1375.jpg" },
      { name: "Lehengas", description: "Bridal, Party Wear, Designer Lehengas", image: "https://www.ajmerafashion.com/uploaded-files/product-images/thumbs/Manish-Malhotra-Bridal-Lehenga-New-Collection-%E2%80%93-Luxurious-Bridal-Couture-by-Ajmera-Fashion-Limited-1-thumbs-600X825.jpg" },
      { name: "Kurtis & Tunics", description: "Straight, A-Line, Anarkali, Kaftan Kurtis", image: "https://assets.ajio.com/medias/sys_master/root/20240813/eFfZ/66bb52676f60443f310518ec/-473Wx593H-443048114-beige-MODEL.jpg" },
      { name: "Dupattas & Stoles", description: "Embroidered, Printed, Phulkari Dupattas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgrnbZiz4pMNuxqwjEogmWb3oBb1LgHWKMfw&s" },
      { name: "Ethnic Gowns", description: "Indo-Western, Floor Length, Anarkali Gowns", image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/35547709/2025/7/14/e711e2fa-9025-4022-9235-cdbdb1db8bae1752479133571-MADHURAM-Floral-Printed-Dress-with-Hand-Embroidered-Detail-3-1.jpg" },
      { name: "Sharara & Gharara", description: "Traditional flared bottom sets", image: "https://inayakhan.shop/cdn/shop/articles/the-difference-between-sharara-and-gharara-a-detailed-guide-inayakhan-shop_70fc2959-6e02-4002-a5f8-f2ae3d9e2d2f.png?v=1721284970" },
      { name: "Palazzo Sets", description: "Kurta with Palazzo combinations", image: "https://assets.panashindia.com/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/8/7/872tb02-4912.jpg" },
      { name: "Bridal Wear", description: "Wedding collections in rich fabrics", image: "https://empress-clothing.com/cdn/shop/files/TT138.jpg?v=1734518310" },
      { name: "Punjabi Suits", description: "Patiala, Phulkari & Boutique style suits", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9s1fS_Z4qny7OIdC5Paaehi6fzKEjt9IUsA&s" },
    ],
  },
  {
    id: "western",
    label: "Western Wear",
    items: [
      { name: "Dresses", description: "Bodycon, Maxi, A-Line, Wrap Dresses", image: "https://m.media-amazon.com/images/I/71YaPA1nJYL._AC_UY1100_.jpg" },
      { name: "Tops & T-Shirts", description: "Crop Tops, Blouses, Casual & Formal Tops", image: "https://littleboxindia.com/cdn/shop/files/Ruched_Button_Down_Puff_Sleeve_Top_in_Yellow_1024x1024.webp?v=1769845331" },
      { name: "Jeans & Trousers", description: "Skinny, Wide Leg, Straight Fit", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS71uTi5vp1S9eEhhNuSlejsPrRecQDYnyqDw&s" },
      { name: "Skirts", description: "Mini, Midi, Maxi & Pencil Skirts", image: "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/FEBRUARY/2/QQau7ZNP_6c35a15181f14325937f349f8dc4ec70.jpg" },
      { name: "Jumpsuits", description: "Casual & Party Wear Jumpsuits", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ80fFINH_rZwKZQ5W756qsLDjfBxmRB4kzjA&s" },
      { name: "Co-ord Sets", description: "Matching top and bottom sets", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT7FrO5UJpA58I4_OYVuK7ZzZPZwCK4g7jMQ&s" },
    ],
  },
  {
    id: "fusion",
    label: "Fusion & More",
    items: [
      { name: "Indo-Western", description: "Fusion of traditional and modern styles", image: "https://www.nidhikashekhar.in/cdn/shop/files/NidhikaShekhar_0248.jpg?v=1757592771&width=1200" },
      { name: "Nightwear", description: "Comfortable and stylish night suits", image: "https://m.media-amazon.com/images/I/61U9TXLvOJL._AC_UY1100_.jpg" },
      { name: "Activewear", description: "Sports bras, leggings, track suits", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUi3eofsTW7ZbhnXYs5P5bCmWimOLMaddnsw&s" },
    ],
  },
];

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState("indian");

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <main className="overflow-x-hidden">
      {/* Header */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-60 h-60 bg-gold/10 rounded-full blur-2xl blur-decoration" />
          <div className="absolute bottom-10 left-20 w-40 h-40 bg-accent/10 rounded-full blur-2xl blur-decoration" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 hero-fade-in">
          <p className="text-gold-light/80 font-body text-sm tracking-[0.4em] uppercase mb-3">
            Our Collections
          </p>
          <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white mb-4">
            Products
          </h1>
          <div className="w-20 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-white/60 font-body max-w-xl mx-auto">
            From traditional Indian elegance to contemporary Western chic — find your perfect style
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 ${
                  activeTab === category.id
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "bg-white text-charcoal hover:bg-rose border border-rose"
                }`}
              >
                {category.label}
                <span className="ml-2 text-xs opacity-60">({category.items.length})</span>
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {activeCategory.items.map((item, index) => (
              <AnimatedSection key={item.name} delay={index * 0.05}>
                <div
                  className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-rose/30"
                >
                  {/* Product Image */}
                  <div className="aspect-[3/4] relative overflow-hidden bg-soft-gray">
                    {item.image.startsWith("http") ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 placeholder-shimmer flex items-center justify-center">
                        <div className="text-center">
                          <svg className="w-10 h-10 text-accent/30 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                          </svg>
                          <p className="text-xs text-accent/50 font-body">Add Image</p>
                        </div>
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-base font-heading font-semibold text-charcoal group-hover:text-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-xs font-body text-charcoal/50 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-4">
              Can&apos;t find what you&apos;re looking for?
            </h2>
            <p className="text-charcoal/60 font-body mb-6">
              We have a vast collection beyond what&apos;s listed here. Reach out to us and we&apos;ll help you find the perfect outfit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="tel:+919996484408"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-body text-sm rounded-full hover:bg-primary-light transition-colors duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call Us
              </a>
              <a
                href="mailto:contact.mstrader@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-body text-sm rounded-full hover:bg-primary hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Email Us
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
