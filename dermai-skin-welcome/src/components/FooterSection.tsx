import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Mail, CheckCircle, ArrowRight, Shield, Heart, Sparkles, PhoneCall } from "lucide-react";
import dermaiLogo from "@/assets/dermai-logo.png";

const FooterSection = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail("");
    }
  };

  return (
    <>
      {/* Dynamic CTA Section */}
      <section className="py-24 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden">
        {/* Background glow orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto bg-card/80 backdrop-blur-md rounded-3xl border border-primary/20 p-8 sm:p-12 shadow-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
              <Sparkles className="w-3.5 h-3.5" />
              Proactive Dermatological Health
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4" style={{ fontFamily: "Playfair Display" }}>
              Ready to Screen Your Skin in Seconds?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mb-8 leading-relaxed">
              Join patients and wellness advocates utilizing DERMAI for confidential, instant skin lesion assessment. No long clinic queues, no hidden fees.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter email for health updates..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 rounded-2xl h-12 bg-background/80 border-border"
                  required
                />
              </div>
              <Button type="submit" size="lg" className="rounded-2xl px-6 font-semibold shadow-md shadow-primary/20 flex items-center gap-2">
                <span>{subscribed ? "Subscribed!" : "Get Updates"}</span>
                {subscribed ? <CheckCircle className="w-4 h-4 text-white" /> : <ArrowRight className="w-4 h-4" />}
              </Button>
            </form>

            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-emerald-600 font-medium mt-3"
              >
                Thank you! You've joined the DERMAI skin health updates newsletter.
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-foreground text-background py-16 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <img src={dermaiLogo} alt="DERMAI" className="w-9 h-9 object-contain brightness-125" />
                <span className="font-black text-xl tracking-tight text-white">DERMAI</span>
              </div>
              <p className="text-xs text-background/70 leading-relaxed mb-4">
                Pioneering machine learning and computer vision for accessible, early-stage dermatological risk screening.
              </p>
              <div className="flex items-center gap-2 text-[11px] text-background/60">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span>Zero Image Retention Architecture</span>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 tracking-wider uppercase">Navigation</h4>
              <ul className="space-y-2.5 text-xs text-background/70">
                <li><a href="#demo" className="hover:text-white transition-colors">Interactive Scanner</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#remedies" className="hover:text-white transition-colors">Natural Remedies & Nutrition</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">AI Features & Metrics</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Plans & Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 tracking-wider uppercase">Clinical Knowledge</h4>
              <ul className="space-y-2.5 text-xs text-background/70">
                <li><a href="#about" className="hover:text-white transition-colors">Advisory Board</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Patient Stories & Feedback</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Medical FAQs</a></li>
                <li><a href="https://isic-archive.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">ISIC Skin Archive</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 tracking-wider uppercase">Emergency Disclaimer</h4>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-background/80 space-y-2">
                <p className="leading-snug">
                  If a mole or lesion is rapidly bleeding, changing color, or causing intense pain, please contact an emergency medical provider immediately.
                </p>
                <div className="flex items-center gap-2 text-primary text-[11px] font-semibold pt-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span>Early detection saves lives</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-background/50">
            <div>
              © 2026 DERMAI Technologies Inc. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-background/80 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-background/80 transition-colors">Terms of Screening</a>
              <a href="#" className="hover:text-background/80 transition-colors">Security & HIPAA</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterSection;

