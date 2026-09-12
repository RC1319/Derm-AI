import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Leaf,
  Activity,
  CheckCircle2,
  Scan,
  HeartPulse,
} from "lucide-react";
import dermaiLogo from "@/assets/dermai-logo.png";

const STATS = [
  { value: "1,880+", label: "ISIC Clinical Lesions", desc: "Gold standard trained dataset" },
  { value: "7-Point", label: "GLCM Texture Extraction", desc: "Homogeneity, Contrast & Energy" },
  { value: "87.5%", label: "Melanoma Sensitivity", desc: "High recall clinical precision" },
  { value: "100% Free", label: "Evidence-Based Remedies", desc: "Dermatologist-curated protocols" },
];

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Dynamic Animated Ambient Orbs */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 25, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 left-1/6 w-[450px] h-[450px] rounded-full bg-primary/15 blur-[120px] -z-10 pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 30, -35, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 right-1/6 w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[130px] -z-10 pointer-events-none"
      />

      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] -z-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headings & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Shimmering Pill Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-primary/15 via-teal-500/15 to-emerald-500/15 border border-primary/30 text-primary rounded-full px-4 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md cursor-default"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin text-primary" style={{ animationDuration: "6s" }} />
              <span className="tracking-wide">Next-Gen Dermatological AI & Botanical Care</span>
            </motion.div>

            {/* Main Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.12] text-foreground tracking-tight"
              style={{ fontFamily: "Playfair Display" }}
            >
              Intelligent Skin Lesion Diagnostic &{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-500 to-emerald-600">
                Natural Healing
                <motion.span
                  className="absolute bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-primary/80 to-teal-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Detect suspicious skin lesions, evaluate melanoma risk factors using machine learning, and access evidence-based botanical recipes and holistic care for everyday skin barrier renewal.
            </p>

            {/* Interactive Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="rounded-full px-8 py-6 text-base shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all gap-2.5 group"
                  asChild
                >
                  <a href="#demo">
                    <Zap className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="font-semibold">Start AI Skin Scan</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 py-6 text-base bg-card/80 hover:bg-secondary gap-2.5 border-border shadow-sm backdrop-blur-md"
                  asChild
                >
                  <a href="#remedies">
                    <Leaf className="w-4 h-4 text-emerald-500" />
                    <span className="font-semibold">Explore Remedies</span>
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Micro Highlights */}
            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Zero Installation Required</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary flex-shrink-0" />
                <span>Confidential & Private</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>Random Forest Trained</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Interactive Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Pulsing Ambient Background Halo */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/30 via-teal-500/20 to-accent/20 blur-3xl opacity-70 animate-pulse" />

              {/* Floating Status Badge Top Left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-4 z-20 bg-card/95 backdrop-blur-xl border border-border p-3 rounded-2xl shadow-xl flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-muted-foreground font-medium">Diagnostic Status</p>
                  <p className="text-xs font-bold text-foreground">AI Neural Online</p>
                </div>
              </motion.div>

              {/* Floating Status Badge Bottom Right */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-5 -right-4 z-20 bg-card/95 backdrop-blur-xl border border-border p-3 rounded-2xl shadow-xl flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                  <Scan className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-muted-foreground font-medium">Melanoma Recall</p>
                  <p className="text-xs font-bold text-primary">87.5% Accuracy</p>
                </div>
              </motion.div>

              {/* Glass Card Container */}
              <div className="relative bg-card/85 backdrop-blur-2xl rounded-3xl p-8 border border-border shadow-2xl space-y-6 overflow-hidden">
                {/* Header Row */}
                <div className="flex items-center justify-between border-b border-border/80 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="relative">
                      <img src={dermaiLogo} alt="DERMAI" className="w-13 h-13 object-contain" />
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-card" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "Playfair Display" }}>
                        DermAI Neural Engine
                      </h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        Live Vision Model v2.4
                      </p>
                    </div>
                  </div>
                </div>

                {/* Animated Pipeline Metrics */}
                <div className="p-4 rounded-2xl bg-secondary/60 border border-border/60 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">Texture Matrix:</span>
                    <span className="text-primary font-bold">GLCM 4-Vector (Contrast, Energy)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">RGB Variance:</span>
                    <span className="text-teal-600 dark:text-teal-400 font-bold">Channel Variance (VCC)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">Dataset Verification:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">1,889 ISIC Samples</span>
                  </div>
                </div>

                {/* Botanical Integration Callout */}
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-foreground leading-relaxed">
                    <strong>Evidence-Based Holistic Care:</strong> Automatic herbal care & dietary suggestions paired with every diagnostic assessment.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Real-Time Stats Ribbon with Stagger Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {STATS.map((s, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card/75 backdrop-blur-md rounded-2xl border border-border p-6 text-center shadow-sm hover:shadow-md hover:border-primary/40 transition-all group"
            >
              <p
                className="text-2xl md:text-4xl font-extrabold text-primary mb-1 group-hover:scale-105 transition-transform"
                style={{ fontFamily: "Playfair Display" }}
              >
                {s.value}
              </p>
              <p className="text-xs md:text-sm font-bold text-foreground mb-0.5">{s.label}</p>
              <p className="text-[11px] text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
