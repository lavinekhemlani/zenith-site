import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Upload, CheckCircle, Loader2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { z } from "zod";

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

      const response = await fetch("https://investor-agent-production.up.railway.app/api/match", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setIsSubmitted(true);
    } catch (error) {
      toast({ title: "Something went wrong", description: "Please try again later.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Layout>
        <Helmet>
          <title>Thank You | Zenith</title>
        </Helmet>
        <section className="section-padding min-h-[70vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg mx-auto px-6"
          >
            <CheckCircle className="w-16 h-16 text-foreground mx-auto mb-6" />
            <h1 className="heading-md mb-4">Submission Received</h1>
            <p className="body-md text-muted-foreground">
              Thank you for submitting your pitch deck. Our team will review it and get back to you via email with matched investors.
            </p>
          </motion.div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>Investor Matching | Zenith</title>
        <meta name="description" content="Submit your pitch deck and get matched with the right investors through Zenith's AI-powered screening." />
      </Helmet>

      <section className="section-padding">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="heading-lg mb-4">Investor Matching</h1>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              Upload your pitch deck and we'll match you with the most relevant investors from our network.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pitch_deck">Pitch Deck (PDF)</Label>
              <div
                className="border-2 border-dashed border-border rounded-sm p-8 text-center cursor-pointer hover:border-foreground/40 transition-colors"
                onClick={() => document.getElementById("pitch_deck")?.click()}
              >
                <input
                  id="pitch_deck"
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
                {file ? (
                  <div className="flex items-center justify-center gap-2 text-foreground">
                    <CheckCircle className="w-5 h-5" />
                    <span className="body-sm font-medium">{file.name}</span>
                  </div>
                ) : (
                  <div className="text-muted-foreground">
                    <Upload className="w-8 h-8 mx-auto mb-2" />
                    <p className="body-sm">Click to upload your pitch deck</p>
                    <p className="text-xs mt-1">PDF only, max 20MB</p>
                  </div>
                )}
              </div>
            </div>

            <Button
              type="submit"
              variant="zenith-filled"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Pitch Deck"
              )}
            </Button>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
}
