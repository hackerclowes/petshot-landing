import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, Image, Infinity } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PricingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Trial tier
const trialTier = {
  id: "trial",
  name: "Test the Magic",
  tagline: "See what AI can do for your products",
  generations: 10,
  exports: 2,
};

// Subscription details
const subscription = {
  price: 99,
  exportsPerMonth: 100,
  features: [
    "Unlimited generations",
    "100 exports per month",
    "Priority workflow",
    "Cancel anytime",
  ],
};

// Export packs (never expire)
const exportPacks = [
  { id: "starter", name: "Starter", exports: 25, price: 49, bestValue: false },
  { id: "pro", name: "Pro", exports: 75, price: 99, bestValue: true },
  { id: "studio", name: "Studio", exports: 200, price: 199, bestValue: false },
];

const PricingModal = ({ open, onOpenChange }: PricingModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-display tracking-tight">
            Get Started
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4 space-y-6">
          {/* Section 1: Trial Card */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Try Free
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
                        {trialTier.exports} exports
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 whitespace-nowrap">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-muted-foreground">Card required · Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Subscription */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Subscribe for Unlimited Access
            </p>
            <div className="relative p-5 rounded-xl border-2 border-primary bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <Infinity className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl font-bold">${subscription.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {subscription.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-1.5 text-sm">
                          <Check className="w-4 h-4 text-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 whitespace-nowrap">
                  Start for free
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Section 3: Export Packs */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Or Buy Export Packs
              </p>
              <Badge variant="outline" className="text-xs bg-muted/50">
                Never expire
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {exportPacks.map((pack) => (
                <motion.div
                  key={pack.id}
                  className={cn(
                    "relative flex flex-col p-5 rounded-xl border bg-card transition-shadow duration-200 hover:shadow-md",
                    pack.bestValue && "border-primary ring-1 ring-primary/20"
                  )}
                  layout
                >
                  {pack.bestValue && (
                    <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs">
                      Best value
                    </Badge>
                  )}

                  <div className="mb-4">
                    <h3 className="font-semibold text-base">{pack.name}</h3>
                  </div>

                  {/* Export count */}
                  <div className="flex items-center gap-2 text-sm mb-4 flex-1">
                    <Image className="w-4 h-4 text-muted-foreground" />
                    <span>{pack.exports} exports</span>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-3xl font-bold">${pack.price}</span>
                    <p className="text-xs text-muted-foreground mt-1">
                      One-time purchase
                    </p>
                  </div>

                  {/* CTA */}
                  <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200">
                    Start for free
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PricingModal;
