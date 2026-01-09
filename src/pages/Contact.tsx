import { useState } from "react";
import { Mail, Phone, MessageCircle, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    business: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      business: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
              <span className="text-foreground">Let's Talk</span>{" "}
              <span className="text-gradient">Advertising.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Ready to grow your brand? Our team is here to help you find the best screens and the best deals in Sydney.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <AnimatedSection animation="slide-right">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Get in touch</h2>
                  <p className="text-muted-foreground text-lg">
                    We usually respond within a few hours. Choose the method that works best for you.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                      <Mail size={22} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email us at</p>
                      <a
                        href="mailto:VithuMedia.com.au+info@gmail.com"
                        className="font-semibold text-foreground hover:text-primary transition-colors text-lg"
                      >
                        VithuMedia.com.au+info@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                      <Phone size={22} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Call our specialists</p>
                      <div className="font-semibold text-foreground text-lg">
                        <a href="tel:0424893545" className="hover:text-primary transition-colors block">0424 893 545</a>
                        <a href="tel:0451891355" className="hover:text-primary transition-colors block">0451 891 355</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div className="bg-accent text-accent-foreground p-8 rounded-3xl">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageCircle size={24} />
                    <h3 className="text-xl font-bold">Chat on WhatsApp</h3>
                  </div>
                  <p className="text-accent-foreground/80 mb-6">
                    Prefer a quick chat? Message us on WhatsApp for instant inquiries and quotes.
                  </p>
                  <a
                    href="https://wa.me/61424893545?text=Hi%2C%20I'm%20interested%20in%20Vithumedia%20advertising"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full bg-primary text-primary-foreground font-semibold py-6 rounded-xl transition-all duration-300 hover:bg-primary/90 group">
                      Open WhatsApp
                      <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-3xl shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="bg-background border-border rounded-xl py-6"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="bg-background border-border rounded-xl py-6"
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
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-background border-border rounded-xl py-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="business">Business Name</Label>
                    <Input
                      id="business"
                      name="business"
                      placeholder="Your Company Pty Ltd"
                      value={formData.business}
                      onChange={handleChange}
                      className="bg-background border-border rounded-xl py-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">How can we help?</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your campaign goals..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-background border-border resize-none rounded-xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-semibold py-6 rounded-xl transition-all duration-300 hover:bg-primary/90 group"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
