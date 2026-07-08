import { Layout } from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Clock, Mail, Calendar, MapPin, Phone, ArrowRight } from "lucide-react";
import { InlineWidget, useCalendlyEventListener } from "react-calendly";
import { supabase } from "@/integrations/supabase/client";

// Image imports
import abstractGrowthImg from "@/assets/contact/abstract-growth.jpg";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useCalendlyEventListener({
    onEventScheduled: () => {
      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'Schedule');
      }
      if (typeof window !== 'undefined' && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: 'calendly_booking',
          calendly_event: 'scheduled'
        });
      }
    }
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      company: formData.get('company') as string,
      message: formData.get('message') as string,
    };

    try {
      const { data: response, error } = await supabase.functions.invoke('send-contact-email', {
        body: data,
      });

      if (error) throw error;

      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'Lead');
      }
      
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error sending message",
        description: "Please try again or email us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Contact Zenith | Talk to a CFO About Your Finances</title>
        <meta name="description" content="Get in touch for a quick conversation — no pressure, just clarity on how to build a stronger financial foundation for your company." />
      </Helmet>
      {/* Hero Section */}
      <section className="section-padding overflow-hidden">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-foreground rounded-full text-sm font-medium mb-6">
                Get in Touch
              </span>
              <h1 className="heading-xl">
                Let's talk about your <span className="italic-emphasis">finances</span>.
              </h1>
              <p className="body-lg text-muted-foreground mt-6 max-w-xl">
                Get in touch for a quick conversation. No pressure, just clarity on how 
                we can help you build a stronger financial foundation.
              </p>

              {/* Contact Info Cards */}
              <div className="mt-12 space-y-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-foreground text-background flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Discovery Call</h3>
                    <p className="body-sm text-muted-foreground mt-1">
                      30 min • Web conferencing details provided upon confirmation.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-foreground text-background flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Select a Date & Time</h3>
                    <p className="body-sm text-muted-foreground mt-1">
                      Choose a time that works best for your schedule.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-foreground text-background flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Or reach out directly</h3>
                    <p className="body-sm text-muted-foreground mt-1">
                      sales@zenith-grp.co
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form with Image Background */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              {/* Decorative Image */}
              <div className="absolute -top-8 -right-8 w-48 h-48 rounded-2xl overflow-hidden opacity-60 hidden lg:block">
                <img 
                  src={abstractGrowthImg} 
                  alt="" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="zenith-card relative z-10">
                <h2 className="heading-sm mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First name</Label>
                      <Input 
                        id="firstName" 
                        name="firstName"
                        placeholder="John" 
                        required 
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last name</Label>
                      <Input 
                        id="lastName" 
                        name="lastName"
                        placeholder="Doe" 
                        required 
                        className="bg-background"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      name="email"
                      type="email" 
                      placeholder="john@company.com" 
                      required 
                      className="bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input 
                      id="company" 
                      name="company"
                      placeholder="Acme Inc." 
                      className="bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">How can we help?</Label>
                    <Textarea 
                      id="message" 
                      name="message"
                      placeholder="Tell us about your business and what you're looking for..."
                      rows={4}
                      required
                      className="bg-background resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="zenith-filled" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    {!isSubmitting && <ArrowRight className="ml-2 w-4 h-4" />}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-foreground text-background">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "24hrs", label: "Response Time" },
              { value: "90+", label: "Happy Founders" },
              { value: "$900M+", label: "Capital Raised" },
              { value: "100%", label: "Client Retention" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="heading-md text-background">{stat.value}</div>
                <div className="body-sm text-background/60 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar Embed */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg">Or book directly</h2>
            <p className="body-lg text-muted-foreground mt-4">
              Schedule a 30-minute discovery call at your convenience.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg"
          >
            <InlineWidget 
              url="https://calendly.com/alan-zenith-grp/30min"
              styles={{ height: '700px', minWidth: '320px' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg">Global Presence</h2>
            <p className="body-lg text-muted-foreground mt-4">
              Serving founders across the globe from our key locations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { city: "London", address: "Financial District", timezone: "GMT" },
              { city: "New York", address: "Manhattan", timezone: "EST" },
              { city: "Singapore", address: "Central Business District", timezone: "SGT" },
            ].map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="zenith-card text-center hover:border-foreground/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-muted mx-auto mb-4 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="heading-sm">{office.city}</h3>
                <p className="body-sm text-muted-foreground mt-2">{office.address}</p>
                <p className="text-xs text-muted-foreground mt-1">{office.timezone}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
