import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Cpu, FileCheck, ArrowRight, Sparkles, CheckCircle2, ShieldAlert } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "1. Capture & Upload",
    badge: "Instant Upload",
    description: "Take or upload a high-resolution photo of any suspicious skin spot, mole, or lesion directly from your phone or desktop.",
    highlights: ["Supports JPG, PNG, WEBP", "Camera & Gallery access", "No signup required for demo"],
    gradient: "from-blue-500/20 via-primary/10 to-transparent",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    step: "02",
    icon: Cpu,
    title: "2. AI Deep Analysis",
    badge: "1.2s Real-Time ML",
    description: "Our multi-feature Random Forest & GLCM computer vision engine analyzes color variance, contrast, and lesion asymmetry in seconds.",
    highlights: ["Texture & GLCM analysis", "Color variance profiling", "Clinical sensitivity 87.5%"],
    gradient: "from-purple-500/20 via-primary/10 to-transparent",
    iconColor: "text-purple-500",
    iconBg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    step: "03",
    icon: FileCheck,
    title: "3. Actionable Insights",
    badge: "Diagnostic Guidance",
    description: "Receive a clear malignancy probability score, risk tiering, holistic care recommendations, and guidance on when to see a dermatologist.",
    highlights: ["Malignancy risk gauge", "Natural remedy suggestions", "ABCDE warning checklist"],
    gradient: "from-emerald-500/20 via-primary/10 to-transparent",
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
  },
];

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-background via-card/30 to-background relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            Simple 3-Step Protocol
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4" style={{ fontFamily: "Playfair Display" }}>
            How DERMAI Protects Your Skin
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            From image capture to clinical-grade probabilistic assessment in under two seconds.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="relative grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Animated connector laser line for desktop */}
          <div className="hidden md:block absolute top-[72px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-500/30 via-purple-500/50 to-emerald-500/30 z-0">
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full -mt-0.5"
              animate={{
                x: ["0%", "400%", "0%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onHoverStart={() => setActiveStep(i)}
              onHoverEnd={() => setActiveStep(null)}
              className="relative z-10 group"
            >
              <div className="h-full bg-card/80 backdrop-blur-md rounded-3xl border border-border/80 group-hover:border-primary/40 p-7 shadow-sm group-hover:shadow-2xl group-hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  {/* Top Step Icon & Step Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                      className={`w-16 h-16 rounded-2xl ${step.iconBg} border flex items-center justify-center shadow-inner`}
                    >
                      <step.icon className={`w-8 h-8 ${step.iconColor}`} />
                    </motion.div>
                    
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-black text-foreground/20 font-mono group-hover:text-primary transition-colors">
                        {step.step}
                      </span>
                      <span className="text-[11px] font-semibold text-primary/80 bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20 mt-1">
                        {step.badge}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Highlights list */}
                <div className="space-y-2 pt-4 border-t border-border/60">
                  {step.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Demo CTA link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#demo"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
          >
            <span>Try the live interactive diagnostic scanner below</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;

