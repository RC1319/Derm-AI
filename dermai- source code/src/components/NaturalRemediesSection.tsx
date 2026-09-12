import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Flame,
  Droplets,
  Layers,
  Sun,
  ShieldAlert,
  ShieldCheck,
  Search,
  Clock,
  Star,
  CheckCircle2,
  AlertTriangle,
  HeartPulse,
  AlertOctagon,
  SunDim,
  X,
  ArrowRight,
  Leaf,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORIES,
  NATURAL_REMEDIES,
  HOLISTIC_NUTRITION_GUIDE,
  DERMATOLOGY_EMERGENCY_RULES,
  Remedy,
} from "@/data/naturalRemedies";

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Droplets: <Droplets className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Sun: <Sun className="w-4 h-4" />,
  ShieldAlert: <ShieldAlert className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  HeartPulse: <HeartPulse className="w-5 h-5 text-emerald-500" />,
  AlertOctagon: <AlertOctagon className="w-5 h-5 text-amber-500" />,
  SunDim: <SunDim className="w-5 h-5 text-teal-500" />,
};

const NaturalRemediesSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedRemedy, setSelectedRemedy] = useState<Remedy | null>(null);

  const filteredRemedies = useMemo(() => {
    return NATURAL_REMEDIES.filter((remedy) => {
      const matchesCategory =
        activeCategory === "all" || remedy.category === activeCategory;
      const matchesSearch =
        remedy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.ingredients.some((ing) =>
          ing.item.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="remedies" className="py-24 bg-gradient-to-b from-background via-secondary/20 to-background relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <Leaf className="w-3.5 h-3.5" />
            <span>Evidence-Based Botanical Skincare</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 tracking-tight" style={{ fontFamily: "Playfair Display" }}>
            Natural Remedies & Holistic Cure
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Discover scientific, dermatologist-reviewed herbal protocols, plant-powered botanicals, and dietary care for benign skin conditions, eczema, acne, and barrier recovery.
          </p>
        </motion.div>

        {/* Search & Category Filter Bar */}
        <div className="max-w-4xl mx-auto mb-12 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search remedies by ingredient (Aloe, Tea Tree, Oatmeal), symptom, or condition..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-base rounded-2xl bg-card border-border shadow-sm focus-visible:ring-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-card hover:bg-secondary/60 text-muted-foreground hover:text-foreground border border-border"
                  }`}
                >
                  {iconMap[cat.icon]}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Remedy Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
          {filteredRemedies.length > 0 ? (
            filteredRemedies.map((remedy, index) => (
              <motion.div
                key={remedy.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col group"
              >
                {/* Header Banner */}
                <div className={`p-6 bg-gradient-to-br ${remedy.imageBg} border-b border-border/50 relative`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-md text-foreground font-medium text-xs">
                      {remedy.categoryLabel}
                    </Badge>
                    <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs bg-background/80 backdrop-blur-md px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 fill-amber-500" />
                      <span>{remedy.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-1" style={{ fontFamily: "Playfair Display" }}>
                    {remedy.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {remedy.tagline}
                  </p>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        {remedy.preparationTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Badge variant="outline" className="text-[10px] font-normal py-0">
                          {remedy.difficulty}
                        </Badge>
                      </span>
                    </div>

                    {/* Key Ingredients */}
                    <div className="space-y-1.5 mb-4">
                      <p className="text-xs font-semibold text-foreground">Key Bioactives:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {remedy.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="inline-block bg-secondary/70 text-secondary-foreground text-[11px] px-2.5 py-1 rounded-lg border border-border/50"
                          >
                            {ing.item.split("(")[0]}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground line-clamp-2 italic">
                      <strong>Best For:</strong> {remedy.bestFor}
                    </p>
                  </div>

                  <Button
                    onClick={() => setSelectedRemedy(remedy)}
                    variant="outline"
                    className="w-full rounded-xl gap-2 mt-4 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all"
                  >
                    <span>View Protocol & Science</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="text-lg font-semibold text-foreground">No matching remedies found</p>
              <p className="text-sm text-muted-foreground mt-1">Try searching for different terms or reset your category filter.</p>
              <Button variant="outline" className="mt-4 rounded-xl" onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}>
                Reset Filters
              </Button>
            </div>
          )}
        </div>

        {/* Holistic Nutrition & Skin Lifestyle Care */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "Playfair Display" }}>
              Holistic Skin Nutrition & Daily Barrier Habits
            </h3>
            <p className="text-sm text-muted-foreground">Skin health is systemic. Pair topical remedies with cellular nutrition.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOLISTIC_NUTRITION_GUIDE.map((guide, idx) => (
              <div key={idx} className="bg-card rounded-3xl border border-border p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-2xl bg-secondary">{iconMap[guide.icon]}</div>
                    <h4 className="font-bold text-foreground text-base">{guide.title}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">{guide.description}</p>
                  <ul className="space-y-2.5">
                    {guide.foods.map((item, i) => (
                      <li key={i} className="text-xs flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-foreground">{item.name}:</strong>{" "}
                          <span className="text-muted-foreground">{item.benefit}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ABCDE Dermatology Medical Warning Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-destructive/10 border border-destructive/30 rounded-3xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-start gap-4">
            <div className="p-3 bg-destructive/20 text-destructive rounded-2xl flex-shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <div>
                <h4 className="text-lg font-bold text-foreground">When NOT to Use Home Remedies: ABCDE Melanoma Criteria</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Natural remedies are suitable for non-cancerous conditions (mild acne, dry eczema, minor sunburn). <strong>Never apply home remedies to suspicious, changing, or irregular moles.</strong>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
                {DERMATOLOGY_EMERGENCY_RULES.map((rule) => (
                  <div key={rule.letter} className="bg-background/80 rounded-xl p-2.5 border border-border text-center">
                    <span className="inline-block w-6 h-6 rounded-full bg-destructive text-destructive-foreground font-extrabold text-xs leading-6 mb-1">
                      {rule.letter}
                    </span>
                    <p className="font-semibold text-xs text-foreground">{rule.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{rule.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selectedRemedy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card w-full max-w-2xl max-h-[90vh] rounded-3xl border border-border shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className={`p-6 bg-gradient-to-br ${selectedRemedy.imageBg} border-b border-border relative flex items-start justify-between`}>
                <div>
                  <Badge variant="secondary" className="mb-2 bg-background/80 text-xs">
                    {selectedRemedy.categoryLabel}
                  </Badge>
                  <h3 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "Playfair Display" }}>
                    {selectedRemedy.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{selectedRemedy.tagline}</p>
                </div>
                <button
                  onClick={() => setSelectedRemedy(null)}
                  className="p-2 rounded-full bg-background/80 hover:bg-background text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-6">
                {/* Ingredients & Quantities */}
                <div>
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-3">
                    <Leaf className="w-4 h-4 text-primary" />
                    Ingredients & Ratios
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {selectedRemedy.ingredients.map((ing, i) => (
                      <div key={i} className="p-3 rounded-2xl bg-secondary/50 border border-border/50">
                        <p className="text-xs font-bold text-foreground">{ing.item}</p>
                        <p className="text-[11px] text-primary font-medium">{ing.amount}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{ing.purpose}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step Instructions */}
                <div>
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-primary" />
                    Application Protocol
                  </h4>
                  <ol className="space-y-2.5">
                    {selectedRemedy.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs bg-secondary/20 p-3 rounded-xl border border-border/40">
                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold text-[11px] flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-foreground leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Clinical / Scientific Rationale */}
                <div className="bg-primary/5 p-4 rounded-2xl border border-primary/20">
                  <h4 className="text-sm font-bold text-primary flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4" />
                    Dermatological Mechanism
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedRemedy.scientificBenefits.map((b, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Safety & Precautions */}
                <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/30">
                  <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    Safety Precautions & Patch Testing
                  </h4>
                  <ul className="space-y-1">
                    {selectedRemedy.precautions.map((p, i) => (
                      <li key={i} className="text-[11px] text-muted-foreground flex items-start gap-2">
                        <span>⚠️</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-border bg-secondary/30 flex justify-end">
                <Button onClick={() => setSelectedRemedy(null)} className="rounded-xl px-6">
                  Done
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default NaturalRemediesSection;
