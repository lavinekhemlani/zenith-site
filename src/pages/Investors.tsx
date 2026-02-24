import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Upload, CheckCircle, Loader2, ArrowLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { Link } from "react-router-dom";
import heroImage from "@/assets/industries/industry-hero.jpg";

const investorSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(1, "Mobile number is required").max(20),
});

export default function Investors() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
      fetch("https://investor-agent-production.up.railway.app/api/match", {
        method: "POST",
        body: formData,
      }).catch((err) => console.error("Background submission error:", err));

      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // No early return — thank you is shown inline in the right panel

  return (
    <>
      <Helmet>
        <title>Investor Matching | Zenith</title>
        <meta name="description" content="Submit your pitch deck and get matched with the right investors through Zenith's AI-powered screening." />
      </Helmet>

      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left Hero Panel */}
        <div className="relative lg:w-1/2 min-h-[40vh] lg:min-h-screen flex flex-col justify-between overflow-hidden">
          <img
            src={heroImage}
            alt="Abstract architecture"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />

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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-normal leading-tight text-white mb-4">
                Find the Right{" "}
                <span className="italic">Investors.</span>
                <br />
                Raise Smarter.
              </h1>
              <p className="text-white/70 text-base md:text-lg max-w-md leading-relaxed">
                Upload your pitch deck and our AI-powered platform will match you with the most relevant investors from our curated network.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="lg:w-1/2 flex items-center justify-center bg-background p-6 sm:p-10 lg:p-16">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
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
                  You will receive the <span className="text-foreground font-medium">top 10 investors</span> matched to your business and stage within <span className="text-foreground font-medium">5 minutes</span> via email.
                </p>
                <Button variant="zenith" asChild>
                  <Link to="/">Back to Home</Link>
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md"
              >
                <div className="mb-10">
                  <h2 className="heading-md mb-2">Get Matched</h2>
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
