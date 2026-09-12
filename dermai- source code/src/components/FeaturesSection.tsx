import { motion } from "framer-motion";
import { Brain, Zap, ShieldCheck, Layers, FileText, Activity, CheckCircle, Sparkles } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Dual-Engine AI Detection",
    desc: "Combines 5-feature Gray Level Co-occurrence Matrix (GLCM) texture metrics with 3-channel RGB variance for deep structural classification.",
    tag: "Machine Learning",
    tagColor: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    glow: "group-hover:border-purple-500/40 group-hover:shadow-purple-500/10",
  },
  {
    icon: Zap,
    title: "Sub-2-Second Inference",
    desc: "Instant real-time classification pipeline delivering diagnostic confidence levels and risk scoring without tedious waiting queues.",
    tag: "Real-Time",
    tagColor: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    glow: "group-hover:border-amber-500/40 group-hover:shadow-amber-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Strict Zero-Retention Privacy",
    desc: "Images are analyzed in ephemeral memory and discarded immediately after processing. Full client encryption protects your personal health data.",
    tag: "HIPAA Compliant",
    tagColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    glow: "group-hover:border-emerald-500/40 group-hover:shadow-emerald-500/10",
  },
  {
    icon: Layers,
    title: "Multi-Condition Screening",
    desc: "Recognizes high-risk malignant lesions including Melanoma and Basal Cell Carcinoma alongside common benign nevi and dermatofibroma.",
    tag: "Multi-Class",
    tagColor: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    glow: "group-hover:border-blue-500/40 group-hover:shadow-blue-500/10",
  },
  {
    icon: Activity,
    title: "Holistic Remedy Protocol",
    desc: "Integrated botanical skincare database offering scientifically researched remedies (Aloe Vera, Niacinamide, Green Tea) for benign maintenance.",
    tag: "Natural Care",
    tagColor: "bg-teal-500/10 text-teal-600 border-teal-500/20",
    glow: "group-hover:border-teal-500/40 group-hover:shadow-teal-500/10",
  },
  {
    icon: FileText,
    title: "Dermatologist-Ready Reports",
    desc: "Generates intuitive diagnostic summaries with malignancy gauges, feature breakdown charts, and formatted printouts for your physician.",
    tag: "Actionable",
    tagColor: "bg-rose-500/10 text-rose-600 border-rose-500/20",
    glow: "group-hover:border-rose-500/40 group-hover:shadow-rose-500/10",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" />
            Cutting-Edge Capabilities
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4" style={{ fontFamily: "Playfair Display" }}>
            Engineered for Precision & Trust
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Combining rigorous clinical datasets, modern machine learning, and holistic dermatological care.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`bg-card rounded-2xl border border-border/80 p-7 shadow-sm hover:shadow-xl ${f.glow} transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <f.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${f.tagColor}`}>
                    {f.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border/40 flex items-center gap-1.5 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <CheckCircle className="w-3.5 h-3.5 text-primary" />
                <span>Validated Algorithm</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

