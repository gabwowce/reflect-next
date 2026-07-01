"use client";

import { motion } from "framer-motion";
import { Moon, Waves, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Navigation } from "@/components/Navigation";
import { MEMBERSHIP_PLANS } from "@/lib/membership";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export function MembershipPage() {
  return (
    <div className="min-h-screen bg-mystical">
      <Navigation />

      <div className="max-w-5xl mx-auto px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Membership
          </h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Choose how you&apos;d like to continue your reflection practice. No pressure. No rush.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {MEMBERSHIP_PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-card/40 backdrop-blur-sm border rounded-2xl p-5 flex flex-col ${
                plan.highlight
                  ? "border-tarot-gold/40 shadow-lg"
                  : "border-border/50"
              }`}
            >
              {plan.highlight && (
                <span className="text-xs font-body text-tarot-gold bg-tarot-gold/10 px-2 py-1 rounded-full self-start mb-3">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-lg text-foreground mb-1">{plan.name}</h3>
              <div className="mb-3">
                <span className="font-display text-2xl text-foreground">{plan.price}</span>
                <span className="text-muted-foreground font-body text-sm ml-1">{plan.period}</span>
              </div>
              <p className="text-muted-foreground font-body text-sm mb-4 flex-grow">
                {plan.description}
              </p>
              <ul className="space-y-2 mb-5">
                {plan.features.map((feature) => (
                  <li key={feature} className="font-body text-sm text-foreground/80 flex items-start gap-2">
                    <span className="text-tarot-gold mt-0.5">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlight ? "ritual" : "outline"}
                className="w-full mt-auto"
                disabled
              >
                {plan.tier === "free"
                  ? "Always Free"
                  : plan.tier === "single"
                  ? "Pay Per Reading"
                  : "Coming Soon"}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-card/20 border border-border/30 rounded-2xl p-6 md:p-8"
        >
          <h2 className="font-display text-xl text-foreground mb-4 text-center">
            Coming Soon for Members
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="text-center p-4">
              <Moon className="w-6 h-6 text-tarot-gold mx-auto mb-2" strokeWidth={1.5} />
              <h3 className="font-display text-sm text-foreground mb-1">Daily Ritual</h3>
              <p className="text-muted-foreground font-body text-xs">
                A single card each morning with a reflection prompt.
              </p>
            </div>
            <div className="text-center p-4">
              <Waves className="w-6 h-6 text-tarot-gold mx-auto mb-2" strokeWidth={1.5} />
              <h3 className="font-display text-sm text-foreground mb-1">Pattern Insights</h3>
              <p className="text-muted-foreground font-body text-xs">
                Monthly overview of recurring themes in your rituals.
              </p>
            </div>
            <div className="text-center p-4">
              <BookOpen className="w-6 h-6 text-tarot-gold mx-auto mb-2" strokeWidth={1.5} />
              <h3 className="font-display text-sm text-foreground mb-1">Ritual Journal</h3>
              <p className="text-muted-foreground font-body text-xs">
                Private notes and reflections alongside your readings.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground font-body mb-4">
            Not sure yet? Start a ritual for free.
          </p>
          <Link href="/">
            <Button variant="ghost" className="font-body">
              Begin a Ritual
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
