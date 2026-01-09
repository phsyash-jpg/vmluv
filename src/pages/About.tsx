import { Link } from "react-router-dom";
import { ArrowRight, Target, Heart, Lightbulb, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import ledVenue from "@/assets/led-venue.jpg";

const About = () => {
  const values = [
    {
      icon: <Target size={28} />,
      title: "Mission-Driven",
      description:
        "We believe every business deserves access to powerful advertising. That's why we've made LED advertising affordable for everyone.",
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Innovation First",
      description:
        "We're constantly pushing the boundaries of what's possible with digital out-of-home advertising and location technology.",
    },
    {
      icon: <Heart size={28} />,
      title: "Customer Success",
      description:
        "Your success is our success. We're committed to helping you achieve real-world results with every campaign.",
    },
  ];


  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24 gradient-bg">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-right">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <MapPin size={16} />
                Sydney-Based
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
                Empowering
                <br />
                <span className="text-gradient">businesses.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                We're on a mission to transform everyday spaces into powerful advertising
                platforms that drive real-world sales for businesses of all sizes.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={200}>
              <div className="relative">
                <img
                  src={ledVenue}
                  alt="Vithumedia LED screens"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="glass-card p-10 md:p-16 rounded-3xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Vision</h2>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                "Empower millions of business owners by transforming everyday spaces
                into powerful, attention-driven digital advertising platforms that
                bring customers in and increase real-world sales."
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>


      {/* Our Story */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="fade-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our story
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Vithumedia was born from a simple observation: traditional advertising
                  is expensive, static, and often inaccessible to the businesses that
                  need it most.
                </p>
                <p>
                  We set out to change that. By building a network of LED screens
                  across Sydney's busiest locations and developing technology that
                  makes booking as easy as a few clicks, we've made premium advertising
                  accessible to everyone — from local cafes to major brands.
                </p>
                <p>
                  Today, we're proud to help hundreds of Sydney businesses turn
                  attention into customers, starting from just $1 per hour.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={200}>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-8 text-center hover-lift">
                  <Users className="w-10 h-10 text-primary mx-auto mb-4" />
                  <p className="font-bold text-2xl mb-1">Local Focus</p>
                  <p className="text-sm text-muted-foreground">Sydney-based team</p>
                </div>
                <div className="glass-card p-8 text-center hover-lift">
                  <Target className="w-10 h-10 text-primary mx-auto mb-4" />
                  <p className="font-bold text-2xl mb-1">Results-Driven</p>
                  <p className="text-sm text-muted-foreground">Real-world impact</p>
                </div>
                <div className="glass-card p-8 text-center hover-lift">
                  <Heart className="w-10 h-10 text-primary mx-auto mb-4" />
                  <p className="font-bold text-2xl mb-1">Customer First</p>
                  <p className="text-sm text-muted-foreground">Your success matters</p>
                </div>
                <div className="glass-card p-8 text-center hover-lift">
                  <Lightbulb className="w-10 h-10 text-primary mx-auto mb-4" />
                  <p className="font-bold text-2xl mb-1">Innovation</p>
                  <p className="text-sm text-muted-foreground">Modern solutions</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-wide">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What drives us
            </h2>
            <p className="text-xl text-muted-foreground">
              Our core values guide everything we do at Vithumedia.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <AnimatedSection
                key={index}
                animation="fade-up"
                delay={index * 100}
              >
                <div className="glass-card p-10 text-center hover-lift h-full">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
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
                  Let's work together
                </h2>
                <p className="text-xl text-background/70 mb-8">
                  Whether you're looking to advertise or host a screen,
                  we'd love to hear from you.
                </p>
                <Link to="/contact">
                  <Button className="btn-hero text-lg px-10 py-6">
                    Get in Touch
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

export default About;