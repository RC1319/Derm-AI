import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Zap, Shield, HelpCircle } from "lucide-react";

const plans = [
  {
    name: "Starter / Community",
    monthlyPrice: "$0",
    annualPrice: "$0",
    period: "/forever",
    desc: "Essential self-screening for individuals exploring initial skin awareness.",
    badge: "Free Screening",
    features: [
      "3 AI-powered skin scans / mo",
      "Malignancy risk probability score",
      "Access to Natural Remedies Guide",
      "ABCDE Melanoma rule reference",
      "Standard email community support",
    ],
    cta: "Start Free Analysis",
    featured: false,
  },
  {
    name: "Personal Health Pro",
    monthlyPrice: "$9",
    annualPrice: "$7",
    period: "/month",
    desc: "Comprehensive skin tracking, unlimited scans, and doctor-ready PDF reports.",
    badge: "Most Popular",
    features: [
      "Unlimited AI lesion screenings",
      "Deep GLCM texture & color metrics",
      "Full Scan History & mole tracking",
      "Export PDF summary for doctor",
      "Priority ML server queue (< 1s)",
      "Holistic care & remedy planner",
    ],
    cta: "Try Pro Free for 14 Days",
    featured: true,
  },
  {
    name: "Clinical / Practice",
    monthlyPrice: "$39",
    annualPrice: "$29",
    period: "/month",
    desc: "For wellness clinics, dermatology practices, and research teams.",
    badge: "For Professionals",
    features: [
      "Multi-practitioner dashboard",
      "REST API access for integrations",
      "Batch lesion image analysis",
      "HIPAA compliant audit logs",
      "Dedicated account manager",
      "Custom dataset model fine-tuning",
    ],
    cta: "Contact Clinical Sales",
    featured: false,
  },
];

const PricingSection = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-background relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" />
            Transparent & Accessible Plans
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4" style={{ fontFamily: "Playfair Display" }}>
            Invest in Proactive Skin Health
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8">
            Choose the level of screening, tracking, and clinical insight that fits your health routine.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-secondary/60 p-1.5 rounded-full border border-border/80">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                !annual ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all ${
                annual ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                Save 25%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {plans.map((plan, i) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl border flex flex-col justify-between p-8 transition-all duration-300 ${
                  plan.featured
                    ? "border-primary bg-card shadow-2xl shadow-primary/10 ring-2 ring-primary/20 md:-translate-y-2"
                    : "border-border/80 bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-xl"
                }`}
              >
                {/* Featured Badge */}
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-bold px-4 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                    {!plan.featured && (
                      <span className="text-[11px] font-semibold text-muted-foreground bg-secondary px-2.5 py-1 rounded-full border border-border">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground mb-6 min-h-[36px]">
                    {plan.desc}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-border/60">
                    <span className="text-4xl lg:text-5xl font-extrabold text-foreground font-mono">
                      {price}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {price === "$0" ? "/forever" : plan.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-semibold text-foreground block uppercase tracking-wider">
                      Included Capabilities:
                    </span>
                    {plan.features.map((f, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                        <div className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center mt-0.5 flex-shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-tight">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  className={`w-full rounded-2xl py-6 font-semibold shadow-md transition-all ${
                    plan.featured
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/25"
                      : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                  }`}
                  onClick={() => {
                    const el = document.getElementById("demo");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Security / Guarantee Footer */}
        <div className="text-center mt-12 flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>256-bit encrypted analysis</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-primary" />
            <span>Cancel or upgrade anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

