import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, Sparkles, MessageSquare, ShieldCheck, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "AI & Accuracy", "Privacy & Safety", "Medical Guidance"];

const faqs = [
  {
    category: "AI & Accuracy",
    q: "How accurate is the DERMAI skin lesion detection engine?",
    a: "Our machine learning model leverages Gray Level Co-occurrence Matrix (GLCM) texture extraction combined with RGB color-variance analysis, trained on a balanced clinical dataset of 1,889 dermatoscopic images. On cross-validation, it achieved an 87.55% sensitivity for detecting malignant lesions. While highly sensitive, it serves as a screening companion rather than a definitive histological diagnosis.",
  },
  {
    category: "Privacy & Safety",
    q: "Is my personal data and photo kept confidential?",
    a: "Yes, 100%. DERMAI operates under a zero-retention ephemeral processing model. Uploaded images are converted in memory for feature extraction and immediately cleared. Your photos are never saved to public servers or sold to advertisers.",
  },
  {
    category: "Medical Guidance",
    q: "Can DERMAI replace an in-person dermatology visit?",
    a: "No. DERMAI is an awareness and early screening tool designed to help you catch irregularities and take prompt action. In-person dermatological evaluation, dermatoscopy, and biopsy remain the gold standard for definitive diagnosis.",
  },
  {
    category: "AI & Accuracy",
    q: "What specific conditions and lesion types does DERMAI analyze?",
    a: "DERMAI classifies suspicious lesions into Malignant vs Benign categories with associated probabilistic confidence scores. It screens for features typical of Melanoma, Basal Cell Carcinoma, and benign Melanocytic Nevi, and includes an interactive ABCDE rule guide.",
  },
  {
    category: "Medical Guidance",
    q: "What should I do if my scan indicates elevated malignancy risk?",
    a: "If your scan shows elevated risk (>50% probability), do not panic, but do schedule a clinical consultation with a board-certified dermatologist immediately. Bring or export your DERMAI summary report for your doctor's review.",
  },
  {
    category: "Privacy & Safety",
    q: "How fast are analysis results generated?",
    a: "Results are processed and returned in under 2 seconds. The ML inference pipeline runs in real-time on our optimized backend.",
  },
];

const FAQSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFaqs = selectedCategory === "All"
    ? faqs
    : faqs.filter((f) => f.category === selectedCategory);

  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5" />
            Knowledge & FAQs
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4" style={{ fontFamily: "Playfair Display" }}>
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8">
            Clear answers regarding our AI diagnostic architecture, privacy policies, and clinical usage.
          </p>

          {/* Category filter pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Accordion type="single" collapsible className="space-y-4">
                {filteredFaqs.map((faq, i) => (
                  <AccordionItem
                    key={faq.q}
                    value={`item-${i}`}
                    className="bg-card/90 backdrop-blur-sm rounded-2xl border border-border/80 px-6 py-1 shadow-sm hover:border-primary/30 transition-colors"
                  >
                    <AccordionTrigger className="text-left font-bold text-foreground text-base hover:no-underline py-4">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                        <span>{faq.q}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pl-5 pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </AnimatePresence>

          {/* Help box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 rounded-3xl bg-secondary/40 border border-border text-center flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="text-left">
              <h4 className="font-bold text-foreground text-base">Have more clinical or technical questions?</h4>
              <p className="text-xs text-muted-foreground mt-0.5">Our support and medical data team are here to assist you.</p>
            </div>
            <a
              href="#demo"
              className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors flex-shrink-0"
            >
              Try Live Demo
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

