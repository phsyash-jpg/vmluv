import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import PricingCard from "@/components/PricingCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Pricing = () => {
  const pricingPlans = [
    {
      title: "Standard",
      price: "$1",
      unit: "per hour",
      description: "Perfect for small local businesses wanting consistent visibility.",
      features: [
        "Ad spot in shared rotation",
        "High-traffic locations",
        "Jaipur Sweets & Patel screens",
        "Monthly performance report",
        "Flexible schedule",
      ],
      popular: true,
      ctaText: "Start for $1/hr",
    },
    {
      title: "Premium",
      price: "Coming Soon",
      unit: "",
      description: "Enhanced placements for brands wanting maximum impact.",
      features: [
        "Priority rotation",
        "Premium locations",
        "Weekly performance data",
        "Custom scheduling",
        "Ad design assistance",
      ],
      ctaText: "Notify Me",
    },
    {
      title: "Enterprise",
      price: "Custom",
      unit: "",
      description: "Full network dominance for major brand launches and agencies.",
      features: [
        "Exclusive slots",
        "Full network access",
        "Real-time analytics",
        "Dedicated account manager",
        "Professional ad production",
      ],
      ctaText: "Contact Sales",
    },
  ];

  const faqs = [
    {
      question: "How does the $1/hour pricing work?",
      answer:
        "Our $1/hour pricing gives you access to a single screen slot during standard hours. Your ad will display in rotation with other advertisers. You can book as little as one hour or scale up to full days and weeks.",
    },
    {
      question: "What format should my ad creative be?",
      answer:
        "We accept most common video and image formats including MP4, MOV, JPG, and PNG. Our screens typically run at 1920x1080 resolution. Our team can help you optimize your content for best results.",
    },
    {
      question: "Can I change my ad content after booking?",
      answer:
        "Yes! You can update your content anytime through our self-service platform. Changes typically go live within minutes for Premium and Enterprise plans.",
    },
    {
      question: "What locations are available?",
      answer:
        "We have screens across Sydney including major shopping centres, high-traffic streets, entertainment venues, and transit locations. Contact us for a full list of current locations.",
    },
    {
      question: "Do you offer creative design services?",
      answer:
        "Yes, our Premium and Enterprise plans include creative design assistance. We can help you create eye-catching content optimized for our LED screens.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
              <span className="text-foreground">Transparent</span>{" "}
              <span className="text-gradient">Pricing.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              High-impact advertising doesn't have to break the bank. Choose a plan that fits your business goals.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <PricingCard {...plan} />
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <p className="text-muted-foreground">
              Need a custom solution?{" "}
              <Link to="/contact" className="text-primary font-semibold hover:underline">
                Let's talk
              </Link>
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Common questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about advertising with Vithumedia.
            </p>
          </AnimatedSection>

          <AnimatedSection className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border px-6 rounded-2xl"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-3xl bg-accent text-accent-foreground p-12 md:p-16">
              <div className="relative z-10 max-w-2xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Ready to get started?
                </h2>
                <p className="text-xl text-accent-foreground/80 mb-8">
                  Book your first campaign in minutes. From just $1 per hour.
                </p>
                <Link to="/contact">
                  <Button className="bg-primary text-primary-foreground font-semibold px-10 py-6 rounded-full text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg">
                    Start Advertising
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
