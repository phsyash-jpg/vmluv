import { Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface PricingCardProps {
  title: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText?: string;
  delay?: number;
}

const PricingCard = ({
  title,
  price,
  unit,
  description,
  features,
  popular = false,
  ctaText = "Get Started",
  delay = 0,
}: PricingCardProps) => {
  return (
    <div
      className={`relative rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col ${
        popular
          ? "bg-accent text-accent-foreground shadow-2xl scale-105"
          : "bg-card border border-border shadow-md"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full">
            <Sparkles size={14} />
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-xl font-bold mb-2 ${popular ? "text-accent-foreground" : "text-foreground"}`}>
          {title}
        </h3>
        <p className={`text-sm ${popular ? "text-accent-foreground/80" : "text-muted-foreground"}`}>
          {description}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className={`text-sm font-medium ${popular ? "text-accent-foreground/70" : "text-muted-foreground"}`}>$</span>
          <span
            className={`text-6xl font-black ${
              popular ? "text-primary" : "text-foreground"
            }`}
          >
            {price.replace("$", "")}
          </span>
          {unit && (
            <span className={`text-lg ${popular ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
              {unit}
            </span>
          )}
        </div>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                popular ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
              }`}
            >
              <Check size={12} strokeWidth={3} />
            </div>
            <span className={`text-sm ${popular ? "text-accent-foreground/90" : "text-muted-foreground"}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link to="/contact" className="mt-auto">
        <Button
          className={`w-full py-6 text-base font-semibold rounded-xl transition-all duration-300 ${
            popular
              ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
              : "bg-foreground text-background hover:bg-foreground/90"
          }`}
        >
          {ctaText}
        </Button>
      </Link>
    </div>
  );
};

export default PricingCard;
