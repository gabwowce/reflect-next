"use client";

import { motion } from "framer-motion";
import { Layers, HeartHandshake, Sparkles, Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Navigation } from "@/components/Navigation";
import { AmbientBackground } from "@/components/AmbientBackground";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const approachIcons = [Layers, HeartHandshake, Sparkles];

export function AboutPage() {
  const t = useTranslations();

  const whoForItems = t.raw("about.whoForItems") as string[];
  const whatNotItems = t.raw("about.whatNotItems") as string[];
  const experienceSteps = t.raw("about.experienceSteps") as string[];

  return (
    <div className="min-h-screen bg-mystical">
      <AmbientBackground />
      <Navigation />

      <div className="max-w-2xl mx-auto px-6 pt-28 pb-20">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24 md:mb-32"
        >
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            {t("about.heading")}
          </h1>
          <p className="text-ritual text-foreground/90 text-lg sm:text-xl mb-8">
            {t("about.subheading")}
          </p>
          <p className="font-body text-muted-foreground leading-relaxed max-w-md mx-auto">
            {t("about.intro")}
          </p>
        </motion.div>

        {/* Our Approach */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mb-24 md:mb-32"
        >
          <motion.h2
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-display text-xl sm:text-2xl text-foreground mb-2 text-center"
          >
            {t("about.approachHeading")}
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-body text-muted-foreground text-sm text-center mb-10"
          >
            {t("about.approachIntro")}
          </motion.p>

          <div className="grid sm:grid-cols-3 gap-8 sm:gap-6">
            {approachIcons.map((Icon, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <Icon className="w-6 h-6 text-tarot-gold mx-auto mb-3" strokeWidth={1.5} />
                <h3 className="font-display text-base text-foreground mb-1">
                  {t(`about.approach${index + 1}Title`)}
                </h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {t(`about.approach${index + 1}Desc`)}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Who For / What Not */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mb-24 md:mb-32"
        >
          <div className="grid sm:grid-cols-2 gap-10 sm:gap-12">
            <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
              <h2 className="font-display text-lg text-foreground mb-4">
                {t("about.whoForHeading")}
              </h2>
              <ul className="space-y-3">
                {whoForItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-body text-foreground/90">
                    <Check className="w-4 h-4 text-tarot-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
              <h2 className="font-display text-lg text-foreground mb-4">
                {t("about.whatNotHeading")}
              </h2>
              <ul className="space-y-3">
                {whatNotItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-body text-foreground/90">
                    <X className="w-4 h-4 text-muted-foreground/50 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-body text-muted-foreground/70 text-sm italic text-center mt-10"
          >
            {t("about.notClosing")}
          </motion.p>
        </motion.section>

        {/* The Experience */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mb-24 md:mb-32 bg-card/30 border border-border/50 rounded-2xl p-6 md:p-10"
        >
          <motion.h2
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-display text-xl text-foreground mb-1 text-center"
          >
            {t("about.experienceHeading")}
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-body text-muted-foreground text-sm text-center mb-8"
          >
            {t("about.experienceIntro")}
          </motion.p>

          <ol className="space-y-4 max-w-sm mx-auto">
            {experienceSteps.map((step, index) => (
              <motion.li
                key={index}
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="flex items-start gap-3"
              >
                <span className="font-display text-sm text-tarot-gold/70 w-4">{index + 1}.</span>
                <span className="font-body text-foreground/90 text-sm">{step}</span>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-foreground font-display text-lg mb-4">
            {t("about.ctaLine")}
          </p>
          <Link href="/">
            <Button variant="ritual" size="lg">
              {t("about.ctaButton")}
            </Button>
          </Link>
        </motion.div>
      </div>

      <footer className="relative px-6 py-8 border-t border-border/30">
        <p className="text-center font-body text-xs text-muted-foreground/60 max-w-md mx-auto">
          {t("about.footer")}
        </p>
      </footer>
    </div>
  );
}
