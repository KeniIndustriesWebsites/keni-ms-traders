"use client";

import AnimatedSection from "@/components/AnimatedSection";

const values = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Quality First",
    desc: "Every garment passes through strict quality checks before reaching our customers. Our ISO 9001:2015 certification ensures consistent standards.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    title: "Customer Happiness",
    desc: "Your satisfaction is our priority. We go the extra mile to help you find the perfect outfit for every occasion.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
      </svg>
    ),
    title: "Fair Pricing",
    desc: "We believe in transparent, honest pricing — giving you the best value for premium fashion without hidden costs.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Wide Range",
    desc: "From ethnic Indian wear to trendy Western styles — we cater to every taste, occasion, and body type.",
  },
];

const processSteps = [
  { step: "01", title: "Sourcing", desc: "We carefully source fabrics from trusted suppliers across India, selecting only the finest materials — silk, cotton, chiffon, georgette, and more." },
  { step: "02", title: "Curation", desc: "Our design team handpicks pieces that match current trends while maintaining timeless appeal. Every collection is thoughtfully curated." },
  { step: "03", title: "Quality Check", desc: "Each garment goes through our ISO-certified quality inspection — checking stitching, fabric integrity, color fastness, and finish." },
  { step: "04", title: "Delivery", desc: "We package every order with care and ensure it reaches you in perfect condition, ready to wear and love." },
];

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
      {/* Header */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-20 w-60 h-60 bg-gold/10 rounded-full blur-2xl blur-decoration" />
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-accent/10 rounded-full blur-2xl blur-decoration" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <p className="text-gold-light/80 font-body text-sm tracking-[0.4em] uppercase mb-3 hero-fade-in">
            Our Story
          </p>
          <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white mb-4 hero-fade-in">
            About Us
          </h1>
          <div className="w-20 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-white/60 font-body max-w-xl mx-auto hero-fade-in">
            Built on trust, driven by quality — serving women&apos;s fashion since 2021
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="grid grid-cols-2 gap-3">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                    <img src="https://cdn.shopify.com/s/files/1/0633/0128/8122/files/Vivaah_Pattu.jpg?v=1746688766" alt="Traditional saree collection" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8">
                    <img src="https://cdn.sareeka.com/image/cache/data2023/faux-georgette-embroidered-yellow-designer-salwar-kameez-267212-1000x1375.jpg" alt="Designer salwar suit" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/30 rounded-2xl -z-10" />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Established 2021</p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-6">
                Bringing <span className="gradient-text">Elegance</span> to Every Woman
              </h2>
              <div className="space-y-4 text-charcoal/70 font-body leading-relaxed">
                <p>
                  Founded in 2021 in the heart of Punjab, <strong className="text-charcoal">MS Traders</strong> began
                  with a simple vision — to make premium women&apos;s fashion accessible to everyone. Based in
                  Jalandhar, we have grown from a small enterprise to a trusted name in women&apos;s clothing.
                </p>
                <p>
                  We specialize in a wide range of women&apos;s garments spanning traditional Indian
                  wear like sarees, salwar suits, and lehengas to modern Western fashion including
                  dresses, co-ord sets, and jumpsuits. Our collection caters to every occasion — from
                  daily wear to bridal couture.
                </p>
                <p>
                  Our commitment to quality has been recognized with the <strong className="text-charcoal">ISO 9001:2015
                  certification</strong>, ensuring that every piece we offer meets the highest standards of
                  quality management. As a registered MSME and GST-compliant enterprise, we operate with
                  full transparency and trust.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                {["ISO 9001:2015", "MSME Registered", "GST Compliant", "Est. 2021"].map((tag) => (
                  <span key={tag} className="px-4 py-2 text-xs font-body font-medium text-primary bg-primary/5 border border-primary/15 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blush/50 rounded-full blur-2xl blur-decoration -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-rose/30 rounded-full blur-2xl blur-decoration translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">What We Stand For</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-charcoal/50 font-body max-w-lg mx-auto mt-4">
              These principles guide everything we do — from sourcing to serving.
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-6" />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <div
                  className="flex gap-5 p-6 rounded-2xl bg-gradient-to-br from-cream to-white border border-rose/30 hover:border-gold/40 hover:shadow-md hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center text-primary">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-charcoal mb-2">{value.title}</h3>
                    <p className="text-sm font-body text-charcoal/60 leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Our Process</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-4">
              From Fabric to <span className="gradient-text">Fashion</span>
            </h2>
            <p className="text-charcoal/50 font-body max-w-lg mx-auto mt-4">
              Every garment that reaches you has been through a meticulous process to ensure the highest quality.
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-6" />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <AnimatedSection key={step.step} delay={index * 0.15}>
                <div
                  className="p-6 rounded-2xl bg-white border border-rose/30 hover:border-gold/40 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 text-center"
                >
                  <span className="text-4xl font-heading font-bold text-gold/30">{step.step}</span>
                  <h3 className="text-lg font-heading font-semibold text-charcoal mt-3 mb-3">{step.title}</h3>
                  <p className="text-sm font-body text-charcoal/60 leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-2xl blur-decoration" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimatedSection>
            <p className="text-gold-light/80 font-body text-sm tracking-[0.3em] uppercase mb-3">Trust & Compliance</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              Our Certifications
            </h2>
            <p className="text-white/50 font-body max-w-lg mx-auto mb-10">
              We are proud to operate as a fully certified and compliant enterprise — giving you complete peace of mind.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { badge: "ISO 9001:2015", title: "Quality Management", desc: "Internationally recognized quality management system certification ensuring consistent product excellence." },
              { badge: "GST Registered", title: "Tax Compliant", desc: "Fully compliant with Goods and Services Tax regulations of India. GSTIN: 03ORYPS3057L1ZO" },
              { badge: "MSME / Udyam", title: "Registered Enterprise", desc: "Registered Micro Enterprise under the Government of India's Udyam scheme. UDYAM: PB-10-0155046" },
            ].map((cert, index) => (
              <AnimatedSection key={cert.badge} delay={index * 0.15}>
                <div
                  className="p-8 rounded-2xl bg-white/10 border border-white/20 hover:border-gold/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-gold flex items-center justify-center">
                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.746 3.746 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                    </svg>
                  </div>
                  <span className="inline-block px-3 py-1 text-xs font-body font-semibold text-gold border border-gold/40 rounded-full mb-3">{cert.badge}</span>
                  <h3 className="text-lg font-heading font-semibold text-white mb-2">{cert.title}</h3>
                  <p className="text-sm font-body text-white/60">{cert.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-4">
              Want to Know More?
            </h2>
            <p className="text-charcoal/60 font-body mb-8">
              We&apos;d love to tell you more about our collections, process, and how we can help you find the perfect outfit. Reach out anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919996484408" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white font-body text-sm rounded-full hover:bg-primary-light transition-colors duration-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                +91 99964 84408 / +91 74949 98457
              </a>
              <a href="mailto:contact.mstrader@gmail.com" className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary text-primary font-body text-sm rounded-full hover:bg-primary hover:text-white transition-all duration-300">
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
