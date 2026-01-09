import { Link } from "react-router-dom";
import { ArrowRight, Eye, DollarSign, TrendingUp, MapPin, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import FeatureCard from "@/components/FeatureCard";
import heroImage from "@/assets/hero-led-screen.jpg";
import ledStreet from "@/assets/led-street.jpg";

const Index = () => {
  const features = [
    {
      icon: <Eye size={24} />,
      title: "High Visibility",
      description:
        "Placed at the exact point of decision in high-foot-traffic shopping centres and venues.",
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Instant Impact",
      description:
        "Dynamic content that catches the eye and stays in the mind longer than static signs.",
    },
    {
      icon: <DollarSign size={24} />,
      title: "Cost-Effective",
      description:
        "The most affordable way to reach local Sydney customers with premium digital media.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="LED advertising screen in Sydney"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="container-wide relative z-10 py-20 text-center">
          <AnimatedSection animation="fade-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-8">
              <span className="text-muted-foreground">Turning</span>
              <br />
              <span className="text-muted-foreground">attention</span>
              <br />
              <span className="text-foreground">into customers.</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              High-impact LED screen advertising in Sydney's most busy locations. Reach thousands of eyes starting from just{" "}
              <span className="text-primary font-semibold">$1 per hour.</span>
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/contact">
                <Button className="bg-primary text-primary-foreground font-semibold px-8 py-6 rounded-full text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg">
                  Advertise Now
                </Button>
              </Link>
              <Link to="/advertise">
                <Button variant="outline" className="font-semibold px-8 py-6 rounded-full text-lg border-foreground/20 hover:bg-secondary transition-all duration-300">
                  Rent a Screen
                </Button>
              </Link>
            </div>
          </AnimatedSection>

          {/* Hero Image Card */}
          <AnimatedSection animation="scale-in" delay={300}>
            <div className="relative max-w-4xl mx-auto">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                <img
                  src={ledStreet}
                  alt="LED screen advertising in action"
                  className="w-full h-80 md:h-96 object-cover"
                />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                  <div className="bg-foreground/80 backdrop-blur-sm text-background px-6 py-3 rounded-full flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-medium uppercase tracking-wider">Live Network • Active Ads</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why LED Section */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why LED Advertising?
            </h2>
            <p className="text-xl text-muted-foreground">
              Traditional ads are ignored. Digital LED screens demand attention and drive real-world sales.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <FeatureCard {...feature} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Price Highlight Section */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground mb-4">Premium Advertising starting from</p>
            <div className="flex items-baseline justify-center gap-1 mb-6">
              <span className="text-8xl md:text-9xl font-black text-primary">$1</span>
              <span className="text-2xl md:text-3xl text-muted-foreground font-medium">p/h</span>
            </div>
            <p className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
              We've democratized high-end advertising. Whether you're a small business or a major brand, our pricing is designed for everyone.
            </p>
            <Link to="/pricing">
              <Button className="bg-foreground text-background font-semibold px-8 py-6 rounded-full text-lg hover:bg-foreground/90 transition-all duration-300">
                View Pricing Plans
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <MapPin size={16} />
              Sydney Based
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Trusted by local Sydney businesses.
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              Vithumedia is proud to be a Sydney-born company. We understand the local landscape and help you target the right suburbs and demographics with precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button className="bg-primary text-primary-foreground font-semibold px-8 py-6 rounded-full text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg">
                  Get Started Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="font-semibold px-8 py-6 rounded-full text-lg border-foreground/20 hover:bg-secondary transition-all duration-300">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
