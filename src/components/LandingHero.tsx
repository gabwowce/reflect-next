"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { MEMBERSHIP_PLANS } from "@/lib/membership";

interface LandingHeroProps {
  onStart: () => void;
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

interface TarotCardFaceProps {
  numeral: string;
  glyph: string;
  name: string;
  variant: "light" | "dark";
  className?: string;
}

function TarotCardFace({ numeral, glyph, name, variant, className = "" }: TarotCardFaceProps) {
  const isDark = variant === "dark";
  return (
    <div
      className={`relative flex flex-col items-center justify-between rounded-2xl ${
        isDark
          ? "bg-gradient-to-br from-[#2a2740] to-[#1a1830] shadow-[0_0_50px_rgba(201,169,110,0.35),0_25px_45px_-18px_rgba(0,0,0,0.7)]"
          : "bg-gradient-to-br from-[#fbf8f2] to-[#f0e9dc] shadow-[0_30px_60px_-22px_rgba(26,26,46,0.55),0_2px_0_rgba(255,255,255,0.6)_inset]"
      } ${className}`}
    >
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-tarot-gold/55" />
      <span className={`font-display tracking-[0.18em] ${isDark ? "text-tarot-gold text-[13px]" : "text-tarot-gold/90 text-[15px]"}`}>
        {numeral}
      </span>
      <span className={`text-tarot-gold leading-none ${isDark ? "text-[44px]" : "text-[52px]"}`}>{glyph}</span>
      <span
        className={`font-display uppercase tracking-[0.16em] ${
          isDark ? "text-tarot-cream text-[15px]" : "text-foreground text-[17px]"
        }`}
      >
        {name}
      </span>
    </div>
  );
}

const heroCards = [
  { numeral: "XVII", glyph: "✧", name: "The Star", style: { "--r": "-11deg" } as React.CSSProperties, transform: "rotate(-11deg) translate(-118px, 26px)", duration: "8s", delay: "0s", z: 1 },
  { numeral: "XVIII", glyph: "☽", name: "The Moon", style: { "--r": "9deg" } as React.CSSProperties, transform: "rotate(9deg) translate(120px, 10px)", duration: "9s", delay: "0.6s", z: 1 },
  { numeral: "XIX", glyph: "☀", name: "The Sun", style: { "--r": "0deg" } as React.CSSProperties, transform: "translateY(-8px)", duration: "7.5s", delay: "0.3s", z: 2 },
];

const pillarGlyphs = ["✧", "☽", "☀", "✵"];

export function LandingHero({ onStart }: LandingHeroProps) {
  const t = useTranslations("landing");
  const stepItems = t.raw("steps.items") as { num: string; title: string; body: string }[];
  const pillars = t.raw("why.pillars") as { title: string; body: string }[];
  const testimonials = t.raw("testimonials.items") as { quote: string; name: string }[];
  const pricingCtas = t.raw("pricing.ctas") as string[];
  const singlePrice = MEMBERSHIP_PLANS.find((plan) => plan.tier === "single")?.price ?? "€1";

  return (
    <div className="min-h-screen bg-secondary text-foreground font-serifBody antialiased overflow-x-hidden">
      {/* Hero */}
      <header className="max-w-6xl mx-auto px-6 sm:px-10 pt-16 sm:pt-20 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.22em] uppercase text-[#8a7a4f] mb-7">
            <span className="w-6 h-px bg-tarot-gold" />
            {t("hero.eyebrow")}
          </div>
          <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-[66px] leading-[1.04] tracking-[-0.01em] mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed text-foreground/75 mb-9 max-w-md">
            {t("hero.subtitle")}
          </p>
          <div className="flex items-center gap-5 flex-wrap">
            <Button
              onClick={onStart}
              variant="ritual"
              size="lg"
              className="rounded-full px-9 py-6 text-base tracking-wide shadow-[0_14px_30px_-12px_rgba(26,26,46,0.55)]"
            >
              {t("hero.ctaBegin")}
            </Button>
            <Link
              href="/space"
              className="inline-flex items-center gap-2 text-base text-foreground hover:text-foreground/80 transition-colors"
            >
              {t("hero.ctaEnterSpace")}
              <span className="text-tarot-gold">→</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative h-[420px] sm:h-[480px] flex items-center justify-center"
        >
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.35),rgba(201,169,110,0)_70%)] blur-[6px] animate-[glowpulse_7s_ease-in-out_infinite]" />
          {heroCards.map((card) => (
            <div
              key={card.name}
              className="absolute"
              style={{
                ...card.style,
                transform: card.transform,
                zIndex: card.z,
                animation: `floaty ${card.duration} ease-in-out infinite`,
                animationDelay: card.delay,
              }}
            >
              <TarotCardFace
                numeral={card.numeral}
                glyph={card.glyph}
                name={card.name}
                variant="light"
                className="w-[150px] h-[250px] sm:w-[170px] sm:h-[280px] px-4 py-6"
              />
            </div>
          ))}
        </motion.div>
      </header>

      {/* Trust bar */}
      <div className="max-w-4xl mx-auto px-6 sm:px-10 pb-16">
        <div className="border-t border-foreground/10 pt-7 flex items-center justify-center flex-wrap gap-x-5 gap-y-2">
          {(t.raw("trustBar.items") as string[]).map((item, index) => (
            <span key={item} className="inline-flex items-center">
              {index > 0 && <span className="text-tarot-gold text-[9px] mr-5">✦</span>}
              <span className="text-xs tracking-[0.16em] uppercase text-muted-foreground whitespace-nowrap">
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Three unhurried steps */}
      <section id="how" className="bg-background">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto px-6 sm:px-10 py-20 sm:py-28"
        >
          <div className="text-center mb-14">
            <div className="text-sm tracking-[0.24em] uppercase text-[#8a7a4f] mb-4">
              {t("steps.eyebrow")}
            </div>
            <h2 className="font-display font-medium text-3xl sm:text-4xl">{t("steps.heading")}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {stepItems.map((step) => (
              <motion.div
                key={step.num}
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="bg-secondary rounded-2xl p-8 border border-foreground/[0.06]"
              >
                <div className="font-display text-2xl text-tarot-gold mb-5">{step.num}</div>
                <h3 className="font-display font-semibold text-2xl mb-3">{step.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Inside a ritual */}
      <section className="bg-tarot-midnight">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto px-6 sm:px-10 py-24 sm:py-28 text-center"
        >
          <motion.div variants={fadeInUp} transition={{ duration: 0.5 }} className="text-sm tracking-[0.24em] uppercase text-tarot-gold mb-4">
            {t("insideRitual.eyebrow")}
          </motion.div>
          <motion.h2 variants={fadeInUp} transition={{ duration: 0.5 }} className="font-display font-medium text-3xl sm:text-4xl text-tarot-cream mb-3">
            {t("insideRitual.heading")}
          </motion.h2>
          <motion.p variants={fadeInUp} transition={{ duration: 0.5 }} className="text-[#a9a6bd] mb-14">
            {t("insideRitual.subheading")}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="max-w-[380px] mx-auto bg-[#1c1a29] rounded-[28px] p-3.5 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] border border-white/[0.06]"
          >
            <div className="relative bg-[#100e1a] rounded-[20px] px-6 py-9 overflow-hidden">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.4),rgba(201,169,110,0)_70%)] blur-[4px] animate-[glowpulse_6s_ease-in-out_infinite]" />
              <TarotCardFace
                numeral="XVIII"
                glyph="☽"
                name="The Moon"
                variant="dark"
                className="relative w-[170px] h-[270px] mx-auto mb-7 px-3.5 py-5.5"
              />
              <div className="relative">
                <div className="blur-[4px] opacity-70 text-left space-y-2.5">
                  <div className="h-[11px] w-[92%] bg-[#3b3852] rounded" />
                  <div className="h-[11px] w-full bg-[#3b3852] rounded" />
                  <div className="h-[11px] w-[76%] bg-[#3b3852] rounded" />
                  <div className="h-[11px] w-[88%] bg-[#3b3852] rounded" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-tarot-gold text-tarot-midnight text-sm font-medium px-5 py-2.5 rounded-full shadow-[0_12px_26px_-8px_rgba(201,169,110,0.6)] whitespace-nowrap">
                    {t("insideRitual.unlockLabel", { price: singlePrice })}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-background">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto px-6 sm:px-10 py-20 sm:py-24 grid sm:grid-cols-3 divide-x divide-foreground/10"
        >
          {/* Illustrative launch quotes — swap for real customer testimonials once collected. */}
          {testimonials.map((item, index) => (
            <motion.div key={item.name} variants={fadeInUp} transition={{ duration: 0.5 }} className="px-6 sm:px-7 text-center first:pl-0 last:pr-0">
              <div
                className="w-9 h-9 rounded-full mx-auto mb-5"
                style={{
                  background: [
                    "linear-gradient(135deg,#C9A96E,#e8d9b8)",
                    "linear-gradient(135deg,#3a3a52,#6a6a80)",
                    "linear-gradient(135deg,#8a7a4f,#C9A96E)",
                  ][index % 3],
                }}
              />
              <p className="font-display italic text-lg leading-relaxed mb-4">&ldquo;{item.quote}&rdquo;</p>
              <div className="text-sm text-[#8a7a4f] tracking-wide">{item.name}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Reflect */}
      <section id="why" className="max-w-6xl mx-auto px-6 sm:px-10 py-24 sm:py-28">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center"
        >
          <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
            <div className="text-sm tracking-[0.24em] uppercase text-[#8a7a4f] mb-4">{t("why.eyebrow")}</div>
            <h2 className="font-display font-medium text-3xl sm:text-4xl leading-[1.1] mb-5">{t("why.heading")}</h2>
            <p className="text-lg leading-relaxed text-foreground/75">{t("why.body")}</p>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-foreground/[0.08] divide-y divide-foreground/[0.08] overflow-hidden"
          >
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="bg-secondary px-7 py-7 flex gap-5 items-start">
                <span className="text-tarot-gold text-xl leading-tight">{pillarGlyphs[index]}</span>
                <div>
                  <h3 className="font-display font-semibold text-xl mb-1">{pillar.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{pillar.body}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-background">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28"
        >
          <div className="text-center mb-14">
            <div className="text-sm tracking-[0.24em] uppercase text-[#8a7a4f] mb-4">{t("pricing.eyebrow")}</div>
            <h2 className="font-display font-medium text-3xl sm:text-4xl">{t("pricing.heading")}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {MEMBERSHIP_PLANS.map((plan, index) => {
              const featured = Boolean(plan.highlight);
              return (
                <motion.div
                  key={plan.tier}
                  variants={fadeInUp}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col rounded-2xl p-7 ${
                    featured
                      ? "bg-tarot-midnight text-tarot-cream shadow-[0_30px_60px_-26px_rgba(26,26,46,0.6)]"
                      : "bg-secondary border border-foreground/10"
                  }`}
                >
                  {featured && (
                    <div className="absolute top-4 right-4 text-xs tracking-[0.14em] uppercase text-tarot-gold">
                      {t("pricing.badge")}
                    </div>
                  )}
                  <div className="font-display text-xl mb-2">{plan.name}</div>
                  <div className="flex items-baseline gap-2 mb-1.5 flex-wrap">
                    <span className="font-display text-4xl font-semibold">{plan.price}</span>
                    <span className={`text-sm ${featured ? "text-[#b7b6c8]" : "text-muted-foreground"}`}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={`text-sm min-h-11 ${featured ? "text-[#cfcede]" : "text-foreground/70"}`}>
                    {plan.description}
                  </p>
                  <div className={`h-px my-5 ${featured ? "bg-tarot-cream/20" : "bg-foreground/10"}`} />
                  <ul className="list-none grid gap-2.5 mb-6 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className={`text-sm flex gap-2 ${featured ? "text-[#e6e5ef]" : "text-foreground/85"}`}>
                        <span className="text-tarot-gold">✦</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {plan.tier === "free" ? (
                    <button
                      onClick={onStart}
                      className="text-center rounded-full py-3 text-sm border border-foreground/35 text-foreground hover:bg-foreground/5 transition-colors"
                    >
                      {pricingCtas[index]}
                    </button>
                  ) : (
                    <Link
                      href="/membership"
                      className={`text-center rounded-full py-3 text-sm transition-colors ${
                        featured
                          ? "bg-tarot-gold text-tarot-midnight font-medium hover:bg-tarot-gold/90"
                          : "border border-foreground/35 text-foreground hover:bg-foreground/5"
                      }`}
                    >
                      {pricingCtas[index]}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="relative max-w-6xl mx-auto px-6 sm:px-10 py-24 sm:py-32 text-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.22] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(201,169,110,0.5) 1px, transparent 1.6px)",
            backgroundSize: "28px 28px",
          }}
        />
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative"
        >
          <motion.div variants={fadeInUp} transition={{ duration: 0.5 }} className="text-tarot-gold text-2xl mb-6">
            ✦
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl leading-[1.08] max-w-2xl mx-auto mb-6"
          >
            {t("finalCta.heading")}
          </motion.h2>
          <motion.p variants={fadeInUp} transition={{ duration: 0.5 }} className="text-lg leading-relaxed text-foreground/75 max-w-md mx-auto mb-9">
            {t("finalCta.subtext")}
          </motion.p>
          <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
            <Button
              onClick={onStart}
              variant="ritual"
              size="lg"
              className="rounded-full px-11 py-6 text-base shadow-[0_16px_34px_-12px_rgba(26,26,46,0.55)]"
            >
              {t("finalCta.button")}
            </Button>
          </motion.div>
          <motion.p variants={fadeInUp} transition={{ duration: 0.5 }} className="mt-5 text-sm text-muted-foreground">
            {t("finalCta.note")}
          </motion.p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-foreground/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-9 flex items-center justify-between flex-wrap gap-4 text-muted-foreground text-sm">
          <div className="flex items-center gap-2.5">
            <span className="text-tarot-gold">✦</span>
            <span className="font-display uppercase tracking-[0.14em] text-foreground text-base">Reflect</span>
          </div>
          <div className="italic">{t("footer.tagline")}</div>
          <div className="flex gap-6">
            {/* No dedicated privacy/contact pages exist yet — placeholders until those routes are built. */}
            <a href="#" className="hover:text-foreground transition-colors">
              {t("footer.privacy")}
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              {t("footer.contact")}
            </a>
          </div>
        </div>
        <p className="max-w-2xl mx-auto px-6 sm:px-10 pb-8 text-center text-xs text-muted-foreground/70">
          {t("footer.disclaimer")}
        </p>
      </footer>
    </div>
  );
}
