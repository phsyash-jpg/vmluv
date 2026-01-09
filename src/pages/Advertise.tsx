import { Link } from "react-router-dom";
import { ArrowRight, Target, Users, TrendingUp, Clock, Sparkles, BarChart3, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import FeatureCard from "@/components/FeatureCard";
import ledStreet from "@/assets/led-street.jpg";
import heroImage from "@/assets/hero-led-screen.jpg";

const Advertise = () => {
  const benefits = [
    {
      icon: <Target size={24} />,
      title: "Reach Your Target Audience",
      description:
        "Our screens are located where your ideal customers shop, dine, and spend their time.",
    },
    {
      icon: <Clock size={24} />,
      title: "Flexible Scheduling",
      description:
        "Book by the hour, day, or month. Update your content anytime, instantly.",
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Real-Time Analytics",
      description:
        "Track impressions and engagement with detailed reporting on your campaigns.",
    },
    {
      icon: <Palette size={24} />,
      title: "Creative Support",
      description:
        "Need help with your ad creative? Our team can help you design eye-catching content.",
    },
  ];

  const audiences = [
    {
      icon: <Sparkles size={32} />,
      title: "Brands & Enterprises",
      description:
        "Scale your brand presence across Sydney's busiest locations with our premium network.",
    },
    {
      icon: <Users size={32} />,
      title: "Marketing Agencies",
      description:
        "Access flexible booking and bulk pricing for your clients' out-of-home campaigns.",
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Small Businesses",
      description:
        "Starting from $1/hour, local businesses can now afford impactful advertising.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 gradient-bg overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={ledStreet}
            alt="LED advertising on Sydney street"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        </div>

        <div className="container-wide relative z-10">
          <div className="max-w-4xl">
            <AnimatedSection animation="fade-up">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles size={16} />
                LED Screen Advertising
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
                Your brand,
                <br />
                <span className="text-gradient">unmissable.</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
                Advertise on premium LED screens across Sydney's high-traffic locations.
                Affordable, flexible, and built to drive real-world results.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/pricing">
                  <Button className="btn-hero group text-lg">
                    See Pricing
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button className="btn-secondary-hero text-lg">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Perfect for every advertiser
            </h2>
            <p className="text-xl text-muted-foreground">
              Whether you're a global brand or a local cafe, our platform makes LED advertising accessible and effective.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {audiences.map((audience, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <div className="glass-card p-10 text-center hover-lift h-full">
                  <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                    {audience.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{audience.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              How it works
            </h2>
            <p className="text-xl text-muted-foreground">
              Getting your ad on our screens is simple. Three steps to maximum visibility.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Choose Your Locations",
                description:
                  "Select from our network of premium LED screens across Sydney's busiest spots.",
              },
              {
                step: "02",
                title: "Upload Your Creative",
                description:
                  "Upload your ad content or work with our team to create something stunning.",
              },
              {
                step: "03",
                title: "Go Live",
                description:
                  "Your ad goes live instantly. Track performance and adjust in real-time.",
              },
            ].map((item, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <div className="relative p-8 rounded-3xl border border-border bg-card hover-lift">
                  <span className="text-7xl font-black text-primary/10 absolute top-4 right-6">
                    {item.step}
                  </span>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mb-6">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-right">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why advertise with Vithumedia?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                We've made premium LED advertising accessible, flexible, and measurable.
                Here's what sets us apart.
              </p>
              <Link to="/contact">
                <Button className="btn-hero group">
                  Start Advertising
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <AnimatedSection
                  key={index}
                  animation="scale-in"
                  delay={index * 100}
                >
                  <FeatureCard {...benefit} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              See it in action
            </h2>
            <p className="text-xl text-muted-foreground">
              Our LED screens capture attention in Sydney's most vibrant locations.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedSection animation="fade-up">
              <div className="relative overflow-hidden rounded-3xl group">
                <img
                  src={heroImage}
                  alt="LED screen in shopping centre"
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-background mb-1">Shopping Centres</h3>
                  <p className="text-background/70">High-traffic retail environments</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <div className="relative overflow-hidden rounded-3xl group">
                <img
                  src={ledStreet}
                  alt="LED screen on street"
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-background mb-1">Urban Streets</h3>
                  <p className="text-background/70">Busy Sydney thoroughfares</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-3xl bg-foreground text-background p-12 md:p-16">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent blur-3xl" />
              </div>

              <div className="relative z-10 max-w-2xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Ready to make your brand unmissable?
                </h2>
                <p className="text-xl text-background/70 mb-8">
                  Join Sydney's fastest-growing LED advertising network.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/pricing">
                    <Button className="btn-hero text-lg px-10 py-6">
                      View Pricing
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button className="bg-background/10 text-background border border-background/20 hover:bg-background/20 text-lg px-10 py-6 rounded-full transition-all duration-300">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Advertise;