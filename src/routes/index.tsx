import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import prodentimHero from "@/assets/prodentim-hero.jpg";
import paymentBadges from "@/assets/payment-badges.png";

const AFFILIATE_LINK = "https://prodentim.com";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ProDentim — Advanced Oral Probiotic Formula" },
      { name: "description", content: "ProDentim is a doctor-formulated oral probiotic with 3.5 billion beneficial strains designed to support healthy teeth, gums, and fresh breath naturally." },
      { property: "og:title", content: "ProDentim — Advanced Oral Probiotic Formula" },
      { property: "og:description", content: "Support your oral microbiome with 3.5 billion probiotic strains. Doctor-formulated for healthy teeth and gums." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How does ProDentim work?",
      answer:
        "ProDentim introduces 3.5 billion beneficial probiotic strains into your oral environment. These strains help repopulate your mouth with good bacteria that support the natural balance of your oral microbiome, which may contribute to healthier teeth and gums over time.",
    },
    {
      question: "When will I see results?",
      answer:
        "Results vary by individual. Many customers report noticeable improvements in breath freshness within the first few weeks. For gum and tooth support, consistent daily use over 60–90 days is recommended for optimal benefits.",
    },
    {
      question: "Is there a money-back guarantee?",
      answer:
        "Yes. ProDentim is backed by a 60-day satisfaction guarantee. If you are not completely satisfied, you can request a full refund within 60 days of your purchase through the official website.",
    },
    {
      question: "Is ProDentim safe for daily use?",
      answer:
        "ProDentim is formulated with natural ingredients and is generally considered safe for daily use as a dietary supplement. As with any new supplement, consult your physician before starting, especially if you are pregnant, nursing, or have a medical condition.",
    },
  ];

  return (
    <div className="min-h-screen bg-soft-blue font-sans text-clinical-navy">
      {/* Sticky Affiliate Header */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-clinical-navy/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-fresh-mint rounded-lg flex items-center justify-center font-bold text-white">
            P
          </div>
          <span className="text-xl font-extrabold tracking-tight uppercase">
            ProDentim
          </span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-wider">
          <a
            href="#benefits"
            className="hover:text-fresh-mint transition-colors"
          >
            Benefits
          </a>
          <a
            href="#reviews"
            className="hover:text-fresh-mint transition-colors"
          >
            Reviews
          </a>
          <a href="#faq" className="hover:text-fresh-mint transition-colors">
            FAQ
          </a>
        </div>
        <a
          href={AFFILIATE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-clinical-navy text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-accent-teal transition-all"
        >
          CLAIM DISCOUNT
        </a>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 px-6 overflow-hidden">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 bg-fresh-mint/10 border border-fresh-mint/20 rounded-full text-accent-teal text-xs font-bold uppercase tracking-widest mb-6">
                Advanced Oral Probiotic Formula
              </div>
              <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8 italic">
                A Healthy Mouth{" "}
                <br />
                <span className="text-fresh-mint">Needs Good Bacteria.</span>
              </h1>
              <p className="text-lg text-clinical-navy/70 leading-relaxed mb-10 max-w-md">
                Support your oral microbiome with 3.5 billion probiotic strains.
                A doctor-formulated approach to help maintain healthy teeth,
                gums, and fresh breath naturally.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={AFFILIATE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-5 bg-fresh-mint text-clinical-navy font-black text-lg rounded-xl hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all uppercase tracking-tighter group"
                >
                  Check Availability
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </a>
                <div className="flex flex-col justify-center text-xs font-bold text-clinical-navy/40 uppercase tracking-widest">
                  <span>Free Shipping</span>
                  <span>60-Day Guarantee</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full aspect-[4/5] bg-white rounded-3xl shadow-2xl shadow-clinical-navy/5 outline outline-1 outline-black/5 outline-offset-[-1px] grid place-items-center relative z-10 overflow-hidden">
                <img
                  src={prodentimHero}
                  alt="ProDentim premium oral probiotic supplement bottle with mint leaves and water droplets"
                  width={1024}
                  height={1280}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-fresh-mint/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-accent-teal/10 rounded-full blur-3xl" />
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="bg-white py-12 border-y border-clinical-navy/5">
          <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-8">
            {[
              "Natural Formula",
              "GMP Certified",
              "Made in USA",
              "Non-GMO",
            ].map((badge) => (
              <div
                key={badge}
                className="text-sm md:text-xl font-bold uppercase tracking-wider text-clinical-navy/50"
              >
                {badge}
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Grid */}
        <section id="benefits" className="py-24 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif italic mb-4">
              Why Your Smile Loves ProDentim
            </h2>
            <div className="w-20 h-1 bg-fresh-mint mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-clinical-navy/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-fresh-mint/10 rounded-full flex items-center justify-center mb-6">
                <div className="w-3 h-3 bg-fresh-mint rounded-full" />
              </div>
              <h3 className="text-xl font-bold mb-4">Microbiome Balance</h3>
              <p className="text-clinical-navy/60 text-sm leading-relaxed">
                Introduces beneficial bacteria that help support a healthy oral
                environment, creating a natural defense against unwanted
                bacteria.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-clinical-navy/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-clinical-navy/5 rounded-full flex items-center justify-center mb-6">
                <div className="w-3 h-3 bg-clinical-navy rounded-full" />
              </div>
              <h3 className="text-xl font-bold mb-4">Gum Wellness</h3>
              <p className="text-clinical-navy/60 text-sm leading-relaxed">
                Specialized probiotic strains target the soft tissues of your
                gums to help support comfort and reduce occasional irritation.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-clinical-navy/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-fresh-mint/10 rounded-full flex items-center justify-center mb-6">
                <div className="w-3 h-3 bg-fresh-mint rounded-full" />
              </div>
              <h3 className="text-xl font-bold mb-4">Natural Brightening</h3>
              <p className="text-clinical-navy/60 text-sm leading-relaxed">
                Natural enzymes help break down surface stains from coffee and
                tea without the harsh chemicals of traditional whitening strips.
              </p>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    &#9733;
                  </span>
                ))}
              </div>
              <h2 className="text-4xl font-serif italic mb-4">
                Verified Customer Experiences
              </h2>
              <p className="text-clinical-navy/60 max-w-lg">
                Join thousands of customers who have made ProDentim part of
                their daily routine.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-2xl border border-clinical-navy/5 shadow-sm">
                <p className="text-clinical-navy/70 mb-6 italic leading-relaxed">
                  "I have tried many mouthwashes and rinses over the years, but
                  nothing felt like it was actually helping long-term. After
                  using ProDentim for a month, my dentist noticed an improvement
                  during my cleaning. I am genuinely impressed."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-fresh-mint/20 flex items-center justify-center font-bold text-fresh-mint text-sm">
                    SJ
                  </div>
                  <div>
                    <p className="text-sm font-bold">Sarah J.</p>
                    <p className="text-xs text-clinical-navy/40">
                      Verified Customer
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-clinical-navy/5 shadow-sm">
                <p className="text-clinical-navy/70 mb-6 italic leading-relaxed">
                  "The difference is noticeable. My breath stays fresh throughout
                  the day, even after my morning coffee. It is such a simple
                  addition to my routine and I feel more confident in close
                  conversations."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-teal/20 flex items-center justify-center font-bold text-accent-teal text-sm">
                    MT
                  </div>
                  <div>
                    <p className="text-sm font-bold">Marcus T.</p>
                    <p className="text-xs text-clinical-navy/40">
                      Verified Customer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-serif italic mb-12 text-center">
              Common Questions
            </h2>
            <div className="divide-y divide-clinical-navy/5">
              {faqs.map((faq, index) => (
                <div key={index} className="py-6">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between text-left font-bold text-lg"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`text-clinical-navy/40 text-2xl transition-transform ${
                        openFaq === index ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {openFaq === index && (
                    <p className="mt-4 text-clinical-navy/60 leading-relaxed text-sm">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto bg-clinical-navy rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-serif text-white italic mb-6">
                Claim Your Special Offer Today
              </h2>
              <p className="text-white/60 mb-10 max-w-md mx-auto">
                Join thousands of customers who have made ProDentim part of
                their daily oral care routine. Limited stock available.
              </p>
              <a
                href={AFFILIATE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-fresh-mint text-clinical-navy px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-transform"
              >
                ORDER NOW & SAVE
              </a>
              <div className="mt-8 flex justify-center">
                <img
                  src={paymentBadges}
                  alt="Secure payment options: Visa, Mastercard, PayPal, SSL Secure"
                  width={512}
                  height={256}
                  className="w-64 h-auto rounded-md opacity-80"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-teal/20 blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-fresh-mint/10 blur-[100px]" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-clinical-navy/5 text-center">
        <p className="text-[10px] text-clinical-navy/40 max-w-3xl mx-auto uppercase tracking-tighter leading-relaxed mb-8">
          Copyright &copy; {new Date().getFullYear()} ProDentim Affiliate
          Review. The information provided on this site is not intended as a
          substitute for professional medical advice. Please consult your
          physician before starting any new dietary supplement. This is an
          affiliate-supported site and may earn commissions on qualifying
          purchases. These statements have not been evaluated by the Food and
          Drug Administration. This product is not intended to diagnose, treat,
          cure, or prevent any disease.
        </p>
        <div className="flex justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-clinical-navy/60">
          <a href="#" className="hover:text-fresh-mint">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-fresh-mint">
            Terms of Service
          </a>
          <a href="#" className="hover:text-fresh-mint">
            Contact Us
          </a>
        </div>
      </footer>

      {/* Sticky CTA Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4">
        <div className="bg-clinical-navy text-white rounded-full p-2 pl-6 flex items-center justify-between shadow-xl ring-1 ring-white/10">
          <span className="text-sm font-bold">Limited Stock Available</span>
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-fresh-mint text-clinical-navy px-5 py-2 rounded-full text-xs font-black hover:brightness-110 transition-all"
          >
            Order Now
          </a>
        </div>
      </div>
    </div>
  );
}
