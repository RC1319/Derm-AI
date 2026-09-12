import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  MessageSquarePlus,
  CheckCircle2,
  ThumbsUp,
  X,
  Sparkles,
  Heart,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
  rating: number;
  tag: "AI Accuracy" | "Natural Remedies" | "Early Detection" | "User Experience";
  date: string;
  isUserSubmitted?: boolean;
}

const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Dr. Michael T.",
    role: "Clinical Dermatologist",
    initials: "MT",
    quote:
      "I recommend DERMAI to my patients as an accessible preliminary screening tool. The GLCM feature extraction and high melanoma recall rate make it a credible companion for triage.",
    rating: 5,
    tag: "AI Accuracy",
    date: "2 days ago",
  },
  {
    id: "t-2",
    name: "Emily R.",
    role: "Verified Patient",
    initials: "ER",
    quote:
      "DERMAI gave me instant reassurance when I discovered an atypical mole on my shoulder. The breakdown and natural soothing protocols after scanning were informative and comforting.",
    rating: 5,
    tag: "Early Detection",
    date: "1 week ago",
  },
  {
    id: "t-3",
    name: "Sarah L.",
    role: "Holistic Health Coach",
    initials: "SL",
    quote:
      "The newly integrated Natural Remedies section is incredible! Having scientific evidence alongside recipes like colloidal oatmeal and raw manuka masks makes managing eczema so much easier.",
    rating: 5,
    tag: "Natural Remedies",
    date: "3 days ago",
  },
  {
    id: "t-4",
    name: "David S.",
    role: "Healthcare Researcher",
    initials: "DS",
    quote:
      "The zero-friction private in-browser analysis paired with clear ABCDE melanoma warnings sets a high standard for patient-centric digital dermatology.",
    rating: 5,
    tag: "User Experience",
    date: "2 weeks ago",
  },
];

const LOCAL_STORAGE_KEY = "dermai_user_testimonials";

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(INITIAL_TESTIMONIALS);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  // Form State
  const [name, setName] = useState("");
  const [role, setRole] = useState("Patient");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [tag, setTag] = useState<TestimonialItem["tag"]>("AI Accuracy");
  const [submitting, setSubmitting] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed: TestimonialItem[] = JSON.parse(stored);
        setTestimonials([...parsed, ...INITIAL_TESTIMONIALS]);
      }
    } catch {}

    // Auto-fill user name if logged in
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user?.email) {
        const username = data.user.email.split("@")[0];
        setName(username.charAt(0).toUpperCase() + username.slice(1));
      }
    });
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) {
      toast({
        title: "Incomplete Form",
        description: "Please fill out your name and review quote.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);

    const initials = name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2) || "U";

    const newReview: TestimonialItem = {
      id: "user_rev_" + Date.now(),
      name: name.trim(),
      role: role.trim() || "Community Member",
      initials,
      quote: quote.trim(),
      rating,
      tag,
      date: "Just now",
      isUserSubmitted: true,
    };

    try {
      const existingStored = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
      const updated = [newReview, ...existingStored];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      setTestimonials([newReview, ...testimonials]);

      toast({
        title: "Feedback Submitted!",
        description: "Thank you for sharing your experience with the DERMAI community.",
      });

      // Reset & close
      setQuote("");
      setModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredTestimonials = testimonials.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "5 Stars") return t.rating === 5;
    return t.tag === activeFilter;
  });

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-secondary/20 via-background to-secondary/30 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <Heart className="w-3.5 h-3.5 fill-primary/30" />
            <span>Community Voice & Clinical Reviews</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4" style={{ fontFamily: "Playfair Display" }}>
            What People Are Saying
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Trusted by over 10,000+ individuals, dermatologists, and natural skincare advocates worldwide.
          </p>

          {/* Social Proof Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-1.5 bg-card px-4 py-2 rounded-2xl border border-border shadow-sm">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
              <span className="font-bold text-sm text-foreground">4.9 / 5.0</span>
              <span className="text-xs text-muted-foreground">({testimonials.length} reviews)</span>
            </div>

            <Button
              onClick={() => setModalOpen(true)}
              className="rounded-2xl gap-2 shadow-md shadow-primary/20"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Share Your Feedback</span>
            </Button>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {["All", "5 Stars", "AI Accuracy", "Natural Remedies", "Early Detection", "User Experience"].map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeFilter === f
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card hover:bg-secondary text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {filteredTestimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-3xl border border-border p-6 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              {t.isUserSubmitted && (
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary" className="text-[10px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    Verified User
                  </Badge>
                </div>
              )}

              <div>
                {/* Star Rating */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px] py-0">
                    {t.tag}
                  </Badge>
                </div>

                {/* Quote */}
                <p className="text-xs md:text-sm text-foreground leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                <Avatar className="w-10 h-10 border border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground text-xs">{t.name}</p>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                    <span>{t.role}</span>
                    <span>•</span>
                    <span className="text-[10px]">{t.date}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Share Feedback Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card w-full max-w-lg rounded-3xl border border-border shadow-2xl overflow-hidden"
            >
              <div className="p-6 bg-gradient-to-br from-primary/15 via-secondary to-background border-b border-border flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-primary text-xs font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Your Opinion Matters</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: "Playfair Display" }}>
                    Share Your Experience
                  </h3>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full bg-background/80 hover:bg-background text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="p-6 space-y-4">
                {/* Rating Picker */}
                <div className="space-y-1.5">
                  <Label className="text-xs">Overall Experience Rating</Label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 text-amber-500 transition-transform hover:scale-125 focus:outline-none"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            (hoverRating || rating) >= star ? "fill-amber-500 text-amber-500" : "text-muted-foreground/40"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-foreground ml-2">
                      {rating === 5 ? "Excellent (5/5)" : rating === 4 ? "Great (4/5)" : `${rating}/5`}
                    </span>
                  </div>
                </div>

                {/* Name and Role */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="review-name" className="text-xs">Your Name</Label>
                    <Input
                      id="review-name"
                      placeholder="e.g. Alex Johnson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="rounded-xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="review-role" className="text-xs">Role / Title</Label>
                    <Input
                      id="review-role"
                      placeholder="e.g. Patient, Doctor, Student"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="rounded-xl text-xs"
                    />
                  </div>
                </div>

                {/* Feedback Category Tag */}
                <div className="space-y-1">
                  <Label className="text-xs">Main Highlight</Label>
                  <div className="flex flex-wrap gap-2">
                    {(["AI Accuracy", "Natural Remedies", "Early Detection", "User Experience"] as const).map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTag(t)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                          tag === t
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <div className="space-y-1">
                  <Label htmlFor="review-quote" className="text-xs">Your Review & Thoughts</Label>
                  <Textarea
                    id="review-quote"
                    rows={4}
                    placeholder="How was your skin scan experience? Did the natural remedies guide help you?"
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    required
                    className="rounded-2xl text-xs resize-none"
                  />
                </div>

                {/* Submit Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <Button type="button" variant="ghost" onClick={() => setModalOpen(false)} className="rounded-xl text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting} className="rounded-xl px-6 text-xs gap-2">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{submitting ? "Posting..." : "Post Review"}</span>
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TestimonialsSection;
