import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, ArrowRight, Clock, Image } from "lucide-react";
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

// Trial tier - separated for visual hierarchy
const trialTier = {
  id: "trial",
  name: "Test the Magic",
  tagline: "See what AI can do for your products",
  generations: 10,
  exports: 2,
  cta: "Start Free Trial",
};

// Paid tiers with use-case naming
const paidTiers = [
  {
    id: "single",
    name: "Single Product",
    tagline: "One hero product shoot",
    duration: "3 days",
    exports: 15,
    price: 39,
    subscriberPrice: 19,
    popular: false,
  },
  {
    id: "portfolio",
    name: "Product Line",
    tagline: "Refresh your catalog",
    duration: "7 days",
    exports: 50,
    price: 99,
    subscriberPrice: 49,
    popular: true,
  },
  {
    id: "brand",
    name: "Full Brand",
    tagline: "Complete visual rebrand",
    duration: "30 days",
    exports: 200,
    price: 249,
    subscriberPrice: 99,
    popular: false,
  },
];

// Subscription details
const subscription = {
  price: 99,
  savings: "50%+",
  tagline: "Perfect for agencies and brands with ongoing needs",
};

const PricingModal = ({ open, onOpenChange }: PricingModalProps) => {
  const [hasSubscription, setHasSubscription] = useState(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-display tracking-tight">
            Choose Your Pack
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4 space-y-6">
          {/* Step 1: Trial Card */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Step 1: Start with a free trial
            </p>
            <div className="relative p-5 rounded-xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{trialTier.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {trialTier.tagline}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {trialTier.generations} generations
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Image className="w-3.5 h-3.5" />
                        {trialTier.exports} high-res exports
                      </span>
                      <span className="text-xs">Card required · Cancel anytime</span>
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 whitespace-nowrap">
                  {trialTier.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Step 2: Paid Tiers */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Step 2: Choose a pack for your project
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {paidTiers.map((tier) => (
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
                      Popular
                    </Badge>
                  )}

                  <div className="mb-4">
                    <h3 className="font-semibold text-base">{tier.name}</h3>
                    <p className="text-sm text-muted-foreground italic">
                      "{tier.tagline}"
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{tier.duration} access</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Image className="w-4 h-4 text-muted-foreground" />
                      <span>{tier.exports} exports</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Sparkles className="w-4 h-4 text-muted-foreground" />
                      <span>Unlimited generations</span>
                    </div>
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
                        {hasSubscription && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${tier.price}
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                    {hasSubscription ? (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs text-primary font-medium mt-1"
                      >
                        Member price
                      </motion.p>
                    ) : (
                      <p className="text-xs text-muted-foreground mt-1">
                        One-time purchase
                      </p>
                    )}
                  </div>

                  {/* CTA */}
                  <button
                    className={cn(
                      "w-full py-2.5 rounded-lg font-medium text-sm transition-colors duration-200",
                      tier.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    Get Started
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Subscription Toggle - Bottom position */}
          <div
            className={cn(
              "p-5 rounded-xl border-2 transition-all duration-300",
              hasSubscription
                ? "bg-primary/5 border-primary/30"
                : "bg-muted/30 border-border hover:border-primary/20"
            )}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Switch
                  checked={hasSubscription}
                  onCheckedChange={setHasSubscription}
                  className="mt-0.5"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">Member Pricing</h4>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs transition-colors",
                        hasSubscription && "bg-primary/10 border-primary/30 text-primary"
                      )}
                    >
                      Save {subscription.savings}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    ${subscription.price}/month · Cancel anytime
                  </p>
                </div>
              </div>

              <AnimatePresence>
                {hasSubscription && (
                  <motion.p
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="text-sm text-muted-foreground italic hidden sm:block"
                  >
                    "{subscription.tagline}"
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {hasSubscription && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-primary/20">
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>Instant savings on all packs</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>Priority support</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>Early access to new features</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PricingModal;
