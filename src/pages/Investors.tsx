import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Upload, CheckCircle, Loader2, ArrowLeft, TrendingUp, Handshake } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { Link } from "react-router-dom";
import heroFundraise from "@/assets/investors/hero-fundraise.jpg";
import heroExit from "@/assets/investors/hero-exit.jpg";

type FlowType = "fundraising" | "exit" | null;
type Step = "select" | "form" | "thanks";

const ENDPOINTS: Record<Exclude<FlowType, null>, string> = {
  fundraising: "https://investor-agent-production.up.railway.app/api/match",
  exit: "https://investor-agent-production.up.railway.app/api/ma-match",
};

const investorSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(1, "Mobile number is required").max(20),
});

export default function Investors() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>("select");
  const [flowType, setFlowType] = useState<FlowType>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: heroFundraise,
      alt: "Modern skyscraper at golden hour",
      heading: <>Find the Right <span className="italic">Investors.</span><br />Raise Smarter.</>,
      sub: "Upload your pitch deck and our AI-powered platform will match you with the most relevant investors from our curated network.",
    },
    {
      image: heroExit,
      alt: "Business professionals closing a deal",
      heading: <>Find the Right <span className="italic">Buyer.</span><br />Exit Stronger.</>,
      sub: "Get matched with strategic acquirers and M&A partners aligned to your business, sector, and growth stage.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 2);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (selected.type !== "application/pdf") {
        toast({ title: "Invalid file", description: "Please upload a PDF file.", variant: "destructive" });
        return;
      }
      if (selected.size > 20 * 1024 * 1024) {
        toast({ title: "File too large", description: "Maximum file size is 20MB.", variant: "destructive" });
        return;
      }
      setFile(selected);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = investorSchema.safeParse({ name, email, phone });
    if (!validation.success) {
      toast({ title: "Validation Error", description: validation.error.errors[0].message, variant: "destructive" });
      return;
    }
    if (!file) {
      toast({ title: "Missing file", description: "Please upload your pitch deck.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("pitch_deck", file);

      // Fire and forget — API processes in background
      fetch(ENDPOINTS[flowType!], {
        method: "POST",
        body: formData,
      }).catch((err) => console.error("Background submission error:", err));

      setStep("thanks");
    } catch (error) {
      console.error("Submission error:", error);
      setStep("thanks");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFlowSelect = (type: FlowType) => {
    setFlowType(type);
    setStep("form");
  };

  return (
    <>
      <Helmet>
        <title>Investor Matching | Zenith</title>
        <meta name="description" content="Submit your pitch deck and get matched with the right investors through Zenith's AI-powered screening." />
      </Helmet>

      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left Hero Panel */}
        <div className="relative lg:w-1/2 min-h-[40vh] lg:min-h-screen flex flex-col justify-between overflow-hidden">
          {/* Carousel images */}
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSlide}
              src={slides[activeSlide].image}
              alt={slides[activeSlide].alt}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-foreground/10" />

          <div className="relative z-10 p-8 flex items-center justify-between">
            <Link to="/" className="font-serif text-2xl font-medium tracking-tight text-white">
              Zenith
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </Link>
          </div>

          <div className="relative z-10 p-8 lg:p-12 pb-12 lg:pb-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-normal leading-tight text-white mb-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSlide}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5 }}
                  className="block"
                >
                  {slides[activeSlide].heading}
                </motion.span>
              </AnimatePresence>
            </h1>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-white/70 text-base md:text-lg max-w-md leading-relaxed"
              >
                {slides[activeSlide].sub}
              </motion.p>
            </AnimatePresence>

            {/* Slide indicators */}
            <div className="flex gap-2 mt-6">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i === activeSlide ? "w-8 bg-white" : "w-4 bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 flex items-center justify-center bg-background p-6 sm:p-10 lg:p-16">
          <AnimatePresence mode="wait">
            {step === "select" && (
              <motion.div
                key="select"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-lg flex flex-col items-center"
              >
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-6"
                >
                  Choose your path
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="heading-md text-center mb-12"
                >
                  What's your <span className="italic font-serif">objective</span>?
                </motion.h2>

                <div className="w-full grid grid-cols-2 gap-5">
                  {[
                    {
                      type: "fundraising" as const,
                      icon: TrendingUp,
                      title: "Fundraise",
                      subtitle: "Raise capital",
                      desc: "Match with investors aligned to your stage & sector",
                    },
                    {
                      type: "exit" as const,
                      icon: Handshake,
                      title: "Exit",
                      subtitle: "M&A advisory",
                      desc: "Find strategic acquirers for your next chapter",
                    },
                  ].map((option, i) => (
                    <motion.button
                      key={option.type}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                      whileHover={{ y: -6, transition: { duration: 0.25 } }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleFlowSelect(option.type)}
                      className="group relative flex flex-col items-center text-center rounded-md border border-border bg-card p-8 pb-10 transition-all duration-300 hover:border-foreground/30 hover:shadow-[0_20px_60px_-15px_hsl(var(--foreground)/0.12)]"
                    >
                      <div className="relative mb-6">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-foreground/10 transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                          <option.icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                        </div>
                      </div>
                      <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">{option.subtitle}</span>
                      <h3 className="text-2xl font-serif font-medium mb-3">{option.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
                        {option.desc}
                      </p>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-foreground transition-all duration-500 group-hover:w-3/4" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === "thanks" && (
              <motion.div
                key="thank-you"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md text-center"
              >
                <CheckCircle className="w-16 h-16 text-foreground mx-auto mb-6" />
                <h2 className="heading-md mb-4">Thank You!</h2>
                <p className="body-md text-muted-foreground mb-8">
                  You will receive the <span className="text-foreground font-medium">top 10 {flowType === "exit" ? "acquirers" : "investors"}</span> matched to your business and stage within <span className="text-foreground font-medium">5 minutes</span> via email.
                </p>
                <Button variant="zenith" asChild>
                  <Link to="/">Back to Home</Link>
                </Button>
              </motion.div>
            )}

            {step === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md"
              >
                <div className="mb-10">
                  <button
                    onClick={() => { setStep("select"); setFlowType(null); }}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                  <h2 className="heading-md mb-2">
                    {flowType === "exit" ? "Find Acquirers" : "Get Matched"}
                  </h2>
                  <p className="body-md text-muted-foreground">
                    Fill in your details and upload your pitch deck to get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                    <Input id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="h-12" />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-12" />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-sm font-medium">Mobile Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} required className="h-12" />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="pitch_deck" className="text-sm font-medium">Pitch Deck</Label>
                    <div
                      className="border border-input rounded-md p-6 text-center cursor-pointer hover:border-foreground/40 transition-colors bg-muted/30"
                      onClick={() => document.getElementById("pitch_deck")?.click()}
                    >
                      <input id="pitch_deck" type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                      {file ? (
                        <div className="flex items-center justify-center gap-2 text-foreground">
                          <CheckCircle className="w-5 h-5" />
                          <span className="text-sm font-medium">{file.name}</span>
                        </div>
                      ) : (
                        <div className="text-muted-foreground">
                          <Upload className="w-6 h-6 mx-auto mb-2" />
                          <p className="text-sm">Click to upload PDF</p>
                          <p className="text-xs mt-1 text-muted-foreground/70">Max 20MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <Button type="submit" variant="zenith-filled" size="lg" className="w-full h-12 mt-2" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" />Submitting...</>
                    ) : (
                      "Submit Pitch Deck"
                    )}
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
