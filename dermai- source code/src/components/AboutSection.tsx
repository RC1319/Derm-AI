import { motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HeartPulse, Stethoscope, Microscope, Award, Sparkles, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "1,889+", label: "Trained Lesions", desc: "Balanced ISIC dataset" },
  { value: "87.55%", label: "Clinical Recall", desc: "Melanoma detection" },
  { value: "< 1.5s", label: "Latency", desc: "Instant classification" },
  { value: "100%", label: "Privacy First", desc: "Zero persistent storage" },
];

const team = [
  {
    name: "Dr. Sarah Chen, MD",
    role: "Chief Medical Advisor",
    specialty: "Clinical Dermatology & Melanoma Oncology",
    initials: "SC",
    color: "from-blue-500/20 to-primary/20",
  },
  {
    name: "Alex Rivera, MS",
    role: "Lead Computer Vision AI",
    specialty: "GLCM Texture Analysis & ML Architectures",
    initials: "AR",
    color: "from-purple-500/20 to-primary/20",
  },
  {
    name: "Dr. James Park, PhD",
    role: "Biomedical Data Scientist",
    specialty: "Statistical Modeling & Cross-Validation",
    initials: "JP",
    color: "from-emerald-500/20 to-primary/20",
  },
  {
    name: "Maya Johnson",
    role: "Head of Patient Experience",
    specialty: "Accessible Healthcare & UX Research",
    initials: "MJ",
    color: "from-amber-500/20 to-primary/20",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
              <HeartPulse className="w-3.5 h-3.5" />
              Our Purpose & Ethics
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-6" style={{ fontFamily: "Playfair Display" }}>
              Democratizing Early Skin Lesion Screening
            </h2>
            
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
              Skin cancer is one of the most treatable forms of cancer when detected early. Yet millions lack rapid access to dermatological specialists. 
              <strong className="text-foreground"> DERMAI</strong> was engineered to bridge this gap by placing instant, preliminary screening intelligence directly in your hands.
            </p>

            <div className="space-y-3 mb-8">
              {[
                "Benchmarked on verified dermatoscopic imaging datasets (ISIC Archive)",
                "Transparent diagnostic probabilities with texture & color feature breakdowns",
                "Integrates gentle, science-backed botanical skin relief protocols",
                "Built to assist and empower—never replacing human medical care",
              ].map((point, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="inline-flex items-center gap-3 p-4 rounded-2xl bg-card border border-primary/20 shadow-sm">
              <Stethoscope className="w-6 h-6 text-primary flex-shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-foreground block">Medical Disclaimer:</span>
                <span className="text-muted-foreground">DERMAI is an AI-assisted screening tool. Always consult a certified dermatologist for biopsy and formal medical treatment.</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-6">
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">Advisory Board & Engineers</span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-card rounded-2xl border border-border/80 p-5 text-center shadow-sm hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="relative mx-auto w-16 h-16 mb-3">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-accent opacity-0 group-hover:opacity-100 blur transition-opacity" />
                    <Avatar className="w-16 h-16 border-2 border-primary/20 relative z-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-base">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  
                  <p className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">
                    {member.name}
                  </p>
                  <p className="text-xs text-primary font-medium mt-0.5">{member.role}</p>
                  <p className="text-[11px] text-muted-foreground mt-1.5 leading-snug">
                    {member.specialty}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Live Metrics Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-card/90 backdrop-blur-sm rounded-2xl border border-border/80 p-6 text-center shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="text-3xl lg:text-4xl font-black text-primary font-mono mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-foreground">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

