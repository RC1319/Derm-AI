import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  AlertTriangle,
  CheckCircle,
  Activity,
  RotateCcw,
  Camera,
  Video,
  X,
  Sparkles,
  ShieldCheck,
  ShieldAlert,
  ArrowDownCircle,
  Image as ImageIcon,
  ScanLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { analyzeSkinBase64, AnalysisResult } from "@/api/dermApi";
import { supabase } from "@/integrations/supabase/client";
import { recordUserScan } from "@/services/userTracker";
import { useToast } from "@/hooks/use-toast";

// Sample base64 demo images so users can test immediately with 1-click
const SAMPLE_BENIGN_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23f6d7b0'/><circle cx='100' cy='100' r='35' fill='%236f4e37' opacity='0.85'/><circle cx='98' cy='98' r='28' fill='%23553a27'/></svg>";

const SAMPLE_MALIGNANT_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23f3ceab'/><path d='M70,80 Q95,45 130,70 T145,125 T100,150 T60,120 Z' fill='%23221b18'/><circle cx='85' cy='75' r='12' fill='%236e261f'/><circle cx='120' cy='115' r='16' fill='%23110f0e'/></svg>";

const DemoSection = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [webcamActive, setWebcamActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) processFile(file);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setWebcamActive(true);
    } catch (err) {
      toast({
        title: "Camera Error",
        description: "Could not access your camera. Please ensure camera permissions are allowed in your browser.",
        variant: "destructive",
      });
    }
  };

  const stopWebcam = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setWebcamActive(false);
  };

  const captureFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    const base64 = canvas.toDataURL("image/jpeg", 0.9);
    stopWebcam();
    setImage(base64);
    analyzeImage(base64);
  };

  const analyzeImage = async (base64Image: string) => {
    setResults(null);
    setAnalyzing(true);
    try {
      const data = await analyzeSkinBase64(base64Image);
      if (data?.error) throw new Error(data.error);
      setResults(data);

      // Track scan in user's profile history
      supabase.auth.getUser().then(({ data: userData }) => {
        if (userData?.user?.email && data.result) {
          recordUserScan(userData.user.email, {
            result: data.result,
            lesionType: data.lesionType,
            confidence: data.confidence,
            riskLevel: data.riskLevel,
          });
        }
      });
    } catch (err: any) {
      console.error("Analysis failed:", err);
      toast({
        title: "Analysis Failed",
        description: err.message || "Could not analyze image. Make sure the backend server is running.",
        variant: "destructive",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Image = e.target?.result as string;
      setImage(base64Image);
      analyzeImage(base64Image);
    };
    reader.readAsDataURL(file);
  };

  const loadSample = (sampleType: "benign" | "malignant") => {
    const sampleSrc = sampleType === "benign" ? SAMPLE_BENIGN_SVG : SAMPLE_MALIGNANT_SVG;
    setImage(sampleSrc);
    analyzeImage(sampleSrc);
  };

  const reset = () => {
    setImage(null);
    setResults(null);
    setAnalyzing(false);
    stopWebcam();
  };

  const isMalignant = results?.result === "Malignant";

  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-secondary/30 via-background to-secondary/30 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <ScanLine className="w-3.5 h-3.5" />
            <span>Real-Time AI Lesion Diagnostic</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4" style={{ fontFamily: "Playfair Display" }}>
            Analyze Skin Lesion with AI
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Upload high-resolution dermoscopic imagery or capture live via camera for instant texture & color variance analysis.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {webcamActive ? (
              <motion.div
                key="webcam"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-card rounded-3xl border border-border p-6 shadow-2xl space-y-4"
              >
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-2 border-primary/40 rounded-2xl pointer-events-none" />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full"
                    onClick={stopWebcam}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <canvas ref={canvasRef} className="hidden" />
                <Button className="w-full py-6 rounded-2xl text-base gap-3 shadow-lg shadow-primary/25" onClick={captureFrame}>
                  <Camera className="w-6 h-6" />
                  Capture & Run Diagnostic
                </Button>
              </motion.div>
            ) : !image ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6"
              >
                {/* Upload Zone */}
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="border-2 border-dashed border-primary/30 hover:border-primary/70 rounded-3xl p-12 text-center cursor-pointer transition-all bg-card/60 backdrop-blur-sm hover:shadow-xl group"
                  onClick={() => document.getElementById("demo-file-input")?.click()}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8" />
                  </div>
                  <p className="text-xl font-bold text-foreground mb-1">Drag & drop skin image here</p>
                  <p className="text-muted-foreground text-sm mb-4">Supports JPEG, PNG, WEBP (Dermoscopic or high-res photo)</p>
                  <Button variant="secondary" className="rounded-full px-6 pointer-events-none">
                    Browse Local File
                  </Button>
                  <input id="demo-file-input" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>

                {/* Webcam & Sample Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    className="py-6 rounded-2xl text-base gap-3 bg-card hover:bg-secondary border-border shadow-sm"
                    onClick={startWebcam}
                  >
                    <Video className="w-5 h-5 text-primary" />
                    Open Live Camera
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      className="flex-1 py-6 rounded-2xl text-xs sm:text-sm gap-2 border border-border"
                      onClick={() => loadSample("benign")}
                    >
                      <ImageIcon className="w-4 h-4 text-emerald-500" />
                      Test Benign Sample
                    </Button>
                    <Button
                      variant="secondary"
                      className="flex-1 py-6 rounded-2xl text-xs sm:text-sm gap-2 border border-border"
                      onClick={() => loadSample("malignant")}
                    >
                      <ImageIcon className="w-4 h-4 text-rose-500" />
                      Test Melanoma Sample
                    </Button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-2xl"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Image Display & Scan Beam */}
                  <div className="relative rounded-2xl overflow-hidden bg-black/5 border border-border">
                    <img src={image} alt="Target Skin Lesion" className="w-full h-72 object-cover rounded-2xl" />
                    {analyzing && (
                      <motion.div
                        className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_15px_rgba(45,212,191,1)]"
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-md text-foreground rounded-xl"
                      onClick={reset}
                    >
                      <RotateCcw className="w-4 h-4 mr-1.5" /> Analyze Another
                    </Button>
                  </div>

                  {/* Results Panel */}
                  <div className="flex flex-col justify-center space-y-5">
                    {analyzing ? (
                      <div className="text-center py-8 space-y-4">
                        <Activity className="w-12 h-12 text-primary mx-auto animate-pulse" />
                        <div>
                          <p className="font-bold text-foreground text-lg">Extracting GLCM & Color Vectors...</p>
                          <p className="text-xs text-muted-foreground mt-1">Evaluating texture homogeneity, contrast & variance</p>
                        </div>
                        <Progress value={85} className="h-2.5 rounded-full" />
                      </div>
                    ) : results ? (
                      <div className="space-y-4">
                        {/* Status Badge */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {isMalignant ? (
                              <ShieldAlert className="w-6 h-6 text-destructive" />
                            ) : (
                              <ShieldCheck className="w-6 h-6 text-emerald-500" />
                            )}
                            <span className="font-extrabold text-foreground text-lg">
                              {isMalignant ? "High-Risk Alert" : "Low-Risk Assessment"}
                            </span>
                          </div>
                          <Badge
                            className={`px-3 py-1 text-xs font-bold rounded-full ${
                              isMalignant
                                ? "bg-destructive text-destructive-foreground"
                                : "bg-emerald-500 text-white"
                            }`}
                          >
                            {results.riskLevel} Risk
                          </Badge>
                        </div>

                        {/* Classification */}
                        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60">
                          <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">AI Classification</p>
                          <p className="text-xl font-extrabold text-foreground mt-0.5" style={{ fontFamily: "Playfair Display" }}>
                            {results.lesionType}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 font-medium">
                            Confidence: <strong className="text-foreground">{results.confidence}%</strong>
                          </p>
                        </div>

                        {/* Confidence Bars */}
                        <div className="space-y-2.5">
                          {results.details.map((d) => (
                            <div key={d.label} className="space-y-1">
                              <div className="flex justify-between text-xs font-semibold">
                                <span className="text-muted-foreground">{d.label}</span>
                                <span className="text-foreground">{d.value}%</span>
                              </div>
                              <Progress
                                value={d.value}
                                className={`h-2 rounded-full ${
                                  d.label.toLowerCase().includes("malignant") && d.value > 50
                                    ? "[&>div]:bg-destructive"
                                    : "[&>div]:bg-primary"
                                }`}
                              />
                            </div>
                          ))}
                        </div>

                        {/* Clinical Recommendation */}
                        {results.recommendation && (
                          <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20">
                            <p className="text-xs text-foreground leading-relaxed">
                              <strong>Recommendation:</strong> {results.recommendation}
                            </p>
                          </div>
                        )}

                        {/* Direct Link to Natural Remedies or Emergency Care */}
                        <div className="pt-2">
                          <Button
                            onClick={() => {
                              const el = document.getElementById("remedies");
                              el?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="w-full rounded-xl gap-2 shadow-md"
                          >
                            <Sparkles className="w-4 h-4" />
                            <span>Explore Evidence-Based Botanical Remedies</span>
                            <ArrowDownCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Medical Disclaimer */}
                <div className="mt-8 flex items-start gap-3 bg-secondary/40 border border-border rounded-2xl p-4">
                  <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Medical Disclaimer:</strong> DermAI uses algorithmic pattern recognition for preliminary screening. It does not replace a clinical biopsy, histopathology examination, or dermatologist consultation.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
