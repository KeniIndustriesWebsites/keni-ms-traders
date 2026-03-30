"use client";

import AnimatedSection from "@/components/AnimatedSection";

const faqs = [
  { q: "What types of clothing do you offer?", a: "We offer a wide range of women's clothing including sarees, salwar suits, lehengas, kurtis, gowns, Western dresses, co-ord sets, jumpsuits, and much more — covering both Indian and Western fashion." },
  { q: "Do you ship across India?", a: "Yes, we serve customers across India. Contact us directly to discuss shipping options and delivery timelines for your location." },
  { q: "Can I request custom or bulk orders?", a: "Absolutely! We handle custom and bulk orders for events, weddings, and businesses. Reach out via phone or email to discuss your requirements." },
  { q: "What is your return/exchange policy?", a: "We want you to be completely satisfied with your purchase. Contact us within 7 days of receiving your order if you need an exchange or have any concerns." },
];

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden">
      {/* Header */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-60 h-60 bg-gold/10 rounded-full blur-2xl blur-decoration" />
          <div className="absolute bottom-10 left-20 w-40 h-40 bg-accent/10 rounded-full blur-2xl blur-decoration" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <p className="text-gold-light/80 font-body text-sm tracking-[0.4em] uppercase mb-3 hero-fade-in">
            Reach Out
          </p>
          <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white mb-4 hero-fade-in">
            Contact Us
          </h1>
          <div className="w-20 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-white/60 font-body max-w-xl mx-auto hero-fade-in">
            Have a question or want to place an order? We&apos;re always happy to help.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <AnimatedSection delay={0}>
              <a
                href="tel:+919996484408"
                className="block p-8 rounded-2xl bg-white border border-rose/30 hover:border-gold/50 hover:shadow-xl hover:-translate-y-1.5 text-center transition-all duration-300 group"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-gold/20 transition-colors duration-300">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-semibold text-charcoal mb-2">Call Us</h3>
                <p className="text-primary font-body font-medium text-lg">+91 99964 84408</p>
                <p className="text-primary font-body font-medium text-lg">+91 74949 98457</p>
                <p className="text-xs text-charcoal/40 font-body mt-2">Mon - Sat, 10 AM - 7 PM</p>
              </a>
            </AnimatedSection>

            {/* Email */}
            <AnimatedSection delay={0.1}>
              <a
                href="mailto:contact.mstrader@gmail.com"
                className="block p-8 rounded-2xl bg-white border border-rose/30 hover:border-gold/50 hover:shadow-xl hover:-translate-y-1.5 text-center transition-all duration-300 group"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-gold/20 transition-colors duration-300">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-semibold text-charcoal mb-2">Email Us</h3>
                <p className="text-primary font-body font-medium">contact.mstrader@gmail.com</p>
                <p className="text-xs text-charcoal/40 font-body mt-2">We reply within 24 hours</p>
              </a>
            </AnimatedSection>

            {/* Address */}
            <AnimatedSection delay={0.2}>
              <div
                className="p-8 rounded-2xl bg-white border border-rose/30 hover:border-gold/50 hover:shadow-xl hover:-translate-y-1.5 text-center transition-all duration-300 group"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-gold/20 transition-colors duration-300">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-semibold text-charcoal mb-2">Visit Us</h3>
                <p className="text-charcoal/70 font-body text-sm leading-relaxed">
                  Village Pandher, Kular<br />
                  Jalandhar, Punjab<br />
                  PIN - 144625
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Why Reach Out */}
          <AnimatedSection className="mb-16">
            <div className="p-8 sm:p-12 rounded-2xl bg-white border border-rose/30">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-4">
                    We&apos;re Here to <span className="gradient-text">Help</span>
                  </h2>
                  <p className="text-charcoal/60 font-body leading-relaxed mb-4">
                    Whether you need help choosing the perfect saree for a wedding, want to place a bulk order
                    for your boutique, or simply have a question about our products — don&apos;t hesitate to reach out.
                  </p>
                  <p className="text-charcoal/60 font-body leading-relaxed">
                    Our team is available Monday through Saturday to assist you with product inquiries,
                    custom orders, sizing guidance, and anything else you need.
                  </p>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Product Inquiries", desc: "Ask about fabrics, sizes, colors, and availability" },
                    { label: "Bulk & Custom Orders", desc: "Special pricing for wholesale and event orders" },
                    { label: "Business Partnerships", desc: "Collaborate with us for your retail needs" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 p-4 rounded-xl bg-cream/70">
                      <div className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0" />
                      <div>
                        <p className="text-sm font-body font-semibold text-charcoal">{item.label}</p>
                        <p className="text-xs font-body text-charcoal/50 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Map Placeholder */}
          <AnimatedSection className="mb-16">
            <div className="rounded-2xl overflow-hidden border border-rose/30 shadow-sm">
              <div className="aspect-[21/9] bg-soft-gray flex items-center justify-center relative">
                <div className="text-center">
                  <svg className="w-12 h-12 text-accent/30 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                  </svg>
                  <p className="text-sm text-accent/50 font-body">Google Map Embed</p>
                  <p className="text-xs text-accent/30 font-body mt-1">Kular, Jalandhar, Punjab 144625</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* FAQ + Business Hours */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* FAQ */}
            <AnimatedSection className="lg:col-span-3">
              <div className="p-8 rounded-2xl bg-white border border-rose/30">
                <h3 className="text-xl font-heading font-semibold text-charcoal mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-5">
                  {faqs.map((faq) => (
                    <div key={faq.q} className="pb-5 border-b border-rose/20 last:border-0 last:pb-0">
                      <h4 className="text-sm font-body font-semibold text-charcoal mb-2">{faq.q}</h4>
                      <p className="text-sm font-body text-charcoal/55 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Business Hours */}
            <AnimatedSection className="lg:col-span-2" delay={0.1}>
              <div className="p-8 rounded-2xl bg-white border border-rose/30 h-full">
                <h3 className="text-xl font-heading font-semibold text-charcoal mb-6">
                  Business Hours
                </h3>
                <div className="space-y-3">
                  {[
                    { day: "Monday", time: "10:00 AM - 7:00 PM" },
                    { day: "Tuesday", time: "10:00 AM - 7:00 PM" },
                    { day: "Wednesday", time: "10:00 AM - 7:00 PM" },
                    { day: "Thursday", time: "10:00 AM - 7:00 PM" },
                    { day: "Friday", time: "10:00 AM - 7:00 PM" },
                    { day: "Saturday", time: "10:00 AM - 7:00 PM" },
                    { day: "Sunday", time: "Closed" },
                  ].map((schedule) => (
                    <div key={schedule.day} className="flex justify-between items-center py-2 border-b border-rose/15 last:border-0">
                      <span className="text-sm font-body text-charcoal/70">{schedule.day}</span>
                      <span className={`text-sm font-body font-medium ${schedule.time === "Closed" ? "text-red-400" : "text-primary"}`}>
                        {schedule.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 rounded-xl bg-cream/70 text-center">
                  <p className="text-xs font-body text-charcoal/50">
                    For urgent queries outside business hours, drop us an email and we&apos;ll get back to you first thing next morning.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </main>
  );
}
