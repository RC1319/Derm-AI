import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Menu,
  X,
  LogOut,
  User,
  Sparkles,
  Leaf,
  Clock,
  Scan,
  ShieldCheck,
  Calendar,
  Layers,
  CheckCircle2,
  AlertTriangle,
  History,
  Users,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import {
  getUserProfile,
  getAllTrackedUsers,
  UserProfileData,
} from "@/services/userTracker";
import { useToast } from "@/hooks/use-toast";
import dermaiLogo from "@/assets/dermai-logo.png";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "AI Scan", href: "#demo" },
  { label: "Natural Remedies", href: "#remedies", badge: "New" },
  { label: "Features", href: "#features" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [allUsers, setAllUsers] = useState<UserProfileData[]>([]);
  const [activeTab, setActiveTab] = useState<"profile" | "history" | "all_users">("profile");

  const navigate = useNavigate();
  const { toast } = useToast();

  const loadProfile = (email: string) => {
    const p = getUserProfile(email);
    setUserProfile(p);
    setAllUsers(getAllTrackedUsers());
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user?.email) loadProfile(session.user.email);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      if (session?.user?.email) loadProfile(session.user.email);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setProfileModalOpen(false);
    toast({ title: "Logged out", description: "You've been signed out safely." });
    navigate("/auth");
  };

  const handleOpenProfile = () => {
    if (user?.email) {
      loadProfile(user.email);
      setProfileModalOpen(true);
    } else {
      navigate("/auth");
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/85 backdrop-blur-xl border-b border-border/80 transition-all">
        <div className="container mx-auto flex items-center justify-between h-18 px-4">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src={dermaiLogo}
              alt="DERMAI Logo"
              className="h-9 w-9 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span
                className="text-xl font-bold text-foreground tracking-tight leading-none"
                style={{ fontFamily: "Playfair Display" }}
              >
                DERMAI
              </span>
              <span className="text-[10px] text-primary font-semibold tracking-wider">
                SKIN AI & BOTANICALS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 relative group"
              >
                <span>{l.label}</span>
                {l.badge && (
                  <span className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/30">
                    {l.badge}
                  </span>
                )}
              </a>
            ))}

            {/* User Session / Auth CTA */}
            <div className="flex items-center gap-3 pl-2 border-l border-border">
              {user ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenProfile}
                    className="flex items-center gap-2 text-xs text-foreground bg-secondary/80 hover:bg-secondary px-3.5 py-2 rounded-full border border-border transition-all hover:border-primary/50 group"
                    title="View Account & Activity History"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span className="max-w-[130px] truncate font-semibold">
                      {user.email.split("@")[0]}
                    </span>
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full w-8 h-8 text-muted-foreground hover:text-destructive"
                    onClick={handleLogout}
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" size="sm" className="rounded-full px-5" asChild>
                  <Link to="/auth">Sign In</Link>
                </Button>
              )}

              <Button
                className="rounded-full px-6 shadow-md shadow-primary/20 gap-1.5 text-sm"
                asChild
              >
                <a href="#demo">
                  <Sparkles className="w-4 h-4" />
                  <span>Try AI Scan</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Mobile Toggle Button */}
          <button
            className="lg:hidden p-2 rounded-xl bg-secondary/60 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border px-4 py-6 space-y-4 shadow-xl">
            <div className="space-y-2">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2 text-sm font-semibold text-foreground hover:text-primary"
                >
                  <span>{l.label}</span>
                  {l.badge && (
                    <span className="bg-emerald-500/15 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {l.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-border space-y-3">
              {user ? (
                <>
                  <div
                    onClick={() => {
                      setMobileOpen(false);
                      handleOpenProfile();
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl bg-secondary cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <User className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-foreground">{user.email}</span>
                    </div>
                    <Badge variant="outline" className="text-[10px]">
                      View Log
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full rounded-full gap-2 text-destructive border-destructive/30"
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </Button>
                </>
              ) : (
                <Button variant="outline" className="w-full rounded-full" asChild>
                  <Link to="/auth" onClick={() => setMobileOpen(false)}>
                    Sign In
                  </Link>
                </Button>
              )}

              <Button className="w-full rounded-full gap-2" asChild>
                <a href="#demo" onClick={() => setMobileOpen(false)}>
                  <Sparkles className="w-4 h-4" />
                  <span>Start Skin Scan</span>
                </a>
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* User Profile & Activity Tracker Modal */}
      <AnimatePresence>
        {profileModalOpen && userProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card w-full max-w-2xl max-h-[88vh] rounded-3xl border border-border shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 bg-gradient-to-r from-primary/20 via-secondary to-background border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                    {userProfile.email[0].toUpperCase()}
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold text-foreground"
                      style={{ fontFamily: "Playfair Display" }}
                    >
                      User Account & Activity Log
                    </h3>
                    <p className="text-xs text-muted-foreground">{userProfile.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setProfileModalOpen(false)}
                  className="p-2 rounded-full bg-background/80 hover:bg-background text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 px-6 pt-4 border-b border-border bg-secondary/20">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`pb-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
                    activeTab === "profile"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Activity Overview</span>
                </button>
                <button
                  onClick={() => setActiveTab("history")}
                  className={`pb-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
                    activeTab === "history"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Scan className="w-3.5 h-3.5" />
                  <span>Scan History ({userProfile.scanHistory?.length || 0})</span>
                </button>
                <button
                  onClick={() => setActiveTab("all_users")}
                  className={`pb-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
                    activeTab === "all_users"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>All Tracked Users ({allUsers.length})</span>
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-6 overflow-y-auto space-y-6">
                {activeTab === "profile" && (
                  <div className="space-y-6">
                    {/* Stat Cards */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-secondary/40 p-4 rounded-2xl border border-border text-center">
                        <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
                        <p className="text-2xl font-extrabold text-foreground">
                          {userProfile.totalLogins}
                        </p>
                        <p className="text-[11px] text-muted-foreground">Total Logins</p>
                      </div>

                      <div className="bg-secondary/40 p-4 rounded-2xl border border-border text-center">
                        <Scan className="w-5 h-5 text-teal-500 mx-auto mb-1" />
                        <p className="text-2xl font-extrabold text-foreground">
                          {userProfile.totalScans}
                        </p>
                        <p className="text-[11px] text-muted-foreground">Scans Run</p>
                      </div>

                      <div className="bg-secondary/40 p-4 rounded-2xl border border-border text-center">
                        <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                        <p className="text-2xl font-extrabold text-emerald-500">Active</p>
                        <p className="text-[11px] text-muted-foreground">Session Status</p>
                      </div>
                    </div>

                    {/* Account Details */}
                    <div className="bg-card rounded-2xl border border-border p-4 space-y-2 text-xs">
                      <div className="flex justify-between py-1 border-b border-border/50">
                        <span className="text-muted-foreground">Account Created:</span>
                        <span className="font-semibold text-foreground">
                          {new Date(userProfile.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/50">
                        <span className="text-muted-foreground">Last Login Activity:</span>
                        <span className="font-semibold text-foreground">
                          {new Date(userProfile.lastLoginAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-muted-foreground">Storage Mode:</span>
                        <span className="font-semibold text-primary">Local Storage Encrypted</span>
                      </div>
                    </div>

                    {/* Recent Logins Timeline */}
                    <div>
                      <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5 mb-3">
                        <History className="w-4 h-4 text-primary" />
                        <span>Recent Login Session Logs</span>
                      </h4>
                      <div className="space-y-2">
                        {userProfile.loginHistory && userProfile.loginHistory.length > 0 ? (
                          userProfile.loginHistory.slice(0, 5).map((log, i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border/40 text-xs"
                            >
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-foreground font-medium">{log.userAgent}</span>
                              </div>
                              <span className="text-[11px] text-muted-foreground">
                                {new Date(log.timestamp).toLocaleString()}
                              </span>
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-muted-foreground">No previous logs recorded.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "history" && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-foreground">
                      Diagnostic Skin Scans for this Account
                    </h4>
                    {userProfile.scanHistory && userProfile.scanHistory.length > 0 ? (
                      <div className="space-y-2.5">
                        {userProfile.scanHistory.map((scan) => (
                          <div
                            key={scan.id}
                            className="p-4 rounded-2xl bg-secondary/40 border border-border flex items-center justify-between"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge
                                  className={`text-[10px] ${
                                    scan.result === "Malignant"
                                      ? "bg-destructive text-white"
                                      : "bg-emerald-500 text-white"
                                  }`}
                                >
                                  {scan.result}
                                </Badge>
                                <span className="font-bold text-xs text-foreground">
                                  {scan.lesionType}
                                </span>
                              </div>
                              <p className="text-[11px] text-muted-foreground">
                                Confidence: <strong>{scan.confidence}%</strong> • Risk:{" "}
                                <strong>{scan.riskLevel}</strong>
                              </p>
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              {new Date(scan.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <Scan className="w-10 h-10 text-muted-foreground mx-auto mb-2 opacity-40" />
                        <p className="text-xs text-muted-foreground">
                          No skin scans run on this account yet.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "all_users" && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-foreground">
                        Global User Login Tracker Directory
                      </h4>
                      <p className="text-[11px] text-muted-foreground">
                        All registered accounts and login session statistics tracked in this system.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {allUsers.map((u) => (
                        <div
                          key={u.email}
                          className="p-3.5 rounded-2xl bg-secondary/30 border border-border flex items-center justify-between text-xs"
                        >
                          <div className="space-y-0.5">
                            <p className="font-bold text-foreground">{u.email}</p>
                            <p className="text-[10px] text-muted-foreground">
                              Logins: <strong>{u.totalLogins}</strong> • Scans:{" "}
                              <strong>{u.totalScans}</strong>
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-muted-foreground block">
                              Last active:
                            </span>
                            <span className="text-[11px] font-medium text-foreground">
                              {new Date(u.lastLoginAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-border bg-secondary/30 flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive text-xs gap-1.5"
                  onClick={handleLogout}
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </Button>
                <Button
                  onClick={() => setProfileModalOpen(false)}
                  className="rounded-xl px-6 text-xs"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
