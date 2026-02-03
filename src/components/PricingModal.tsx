import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PricingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const pricingTiers = [
  {
    id: "free",
    name: "Free Trial",
    duration: "3 days",
    exports: 3,
    price: 0,
    subscriberPrice: 0,
    popular: false,
    cta: "Start Free",
    features: ["Unlimited generations", "3 high-res exports", "All styles included"],
  },
  {
    id: "starter",
    name: "Starter",
    duration: "3 days",
    exports: 25,
    price: 29,
    subscriberPrice: 9,
    popular: false,
    cta: "Get Started",
    features: ["Unlimited generations", "25 high-res exports", "All styles included", "Priority processing"],
  },
  {
    id: "pro",
    name: "Pro",
    duration: "7 days",
    exports: 100,
    price: 79,
    subscriberPrice: 24,
    popular: true,
    cta: "Buy Pro",
    features: ["Unlimited generations", "100 high-res exports", "All styles included", "Priority processing", "Bulk export"],
  },
];

const studioTier = {
  id: "studio",
  name: "Studio",
  duration: "30 days",
  exports: 500,
  price: 199,
  subscriberPrice: 59,
  cta: "Get Studio",
  features: ["Unlimited generations", "500 high-res exports", "All styles included", "Priority processing", "Bulk export", "API access"],
};

const PricingModal = ({ open, onOpenChange }: PricingModalProps) => {
  const [hasSubscription, setHasSubscription] = useState(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-display tracking-tight">Pricing</DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4">
          {/* Subscription toggle */}
          <div
            className={cn(
              "flex items-center justify-between p-4 rounded-xl border mb-6 transition-colors duration-200",
              hasSubscription
                ? "bg-primary/5 border-primary/30"
                : "bg-muted/50 border-border"
            )}
          >
            <div className="flex items-center gap-3">
              <Sparkles className={cn("w-5 h-5", hasSubscription ? "text-primary" : "text-muted-foreground")} />
              <div>
                <p className={cn("font-medium text-sm", hasSubscription ? "text-foreground" : "text-muted-foreground")}>
                  Subscribe & save 70% on all packs
                </p>
                <p className="text-xs text-muted-foreground">$19/month · Cancel anytime</p>
              </div>
            </div>
            <Switch
              checked={hasSubscription}
              onCheckedChange={setHasSubscription}
            />
          </div>

          {/* Pricing tiers grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.id}
                className={cn(
                  "relative flex flex-col p-5 rounded-xl border bg-card transition-shadow duration-200 hover:shadow-md",
                  tier.popular && "border-primary ring-1 ring-primary/20"
                )}
                layout
              >
                {tier.popular && (
                  <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs">
                    Most Popular
                  </Badge>
                )}

                <div className="mb-4">
                  <h3 className="font-semibold text-lg">{tier.name}</h3>
                  <p className="text-sm text-muted-foreground">{tier.duration} access</p>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hasSubscription ? "sub" : "nosub"}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-baseline gap-2"
                    >
                      <span className="text-3xl font-bold">
                        ${hasSubscription ? tier.subscriberPrice : tier.price}
                      </span>
                      {hasSubscription && tier.price > 0 && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${tier.price}
                        </span>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  <p className="text-xs text-muted-foreground mt-1">
                    {tier.exports} exports included
                  </p>
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-2 mb-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-success shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={cn(
                    "w-full py-2.5 rounded-lg font-medium text-sm transition-colors duration-200",
                    tier.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {tier.cta}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Studio tier - full width */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-xl border bg-muted/30 hover:shadow-md transition-shadow duration-200"
            layout
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg">{studioTier.name}</h3>
                <Badge variant="outline" className="text-xs">Best Value</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {studioTier.duration} · {studioTier.exports} exports · Perfect for agencies
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {studioTier.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Check className="w-3 h-3 text-success" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hasSubscription ? "sub" : "nosub"}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2 }}
                  className="text-right"
                >
                  <span className="text-2xl font-bold">
                    ${hasSubscription ? studioTier.subscriberPrice : studioTier.price}
                  </span>
                  {hasSubscription && (
                    <span className="text-sm text-muted-foreground line-through ml-2">
                      ${studioTier.price}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
              <button className="px-6 py-2.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 whitespace-nowrap">
                {studioTier.cta}
              </button>
            </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PricingModal;
