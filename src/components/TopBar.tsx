import { motion } from "framer-motion";

interface TopBarProps {
  onGetStarted?: () => void;
}

const TopBar = ({ onGetStarted }: TopBarProps) => {
  return (
    <motion.header
      className="flex items-center justify-between px-6 lg:px-12 py-4 lg:py-6"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
          <div className="w-4 h-4 rounded bg-primary" />
        </div>
        <span className="font-display text-lg font-medium tracking-tight">
          PetVision
        </span>
      </div>

      {/* Right side nav */}
      <nav className="flex items-center gap-6">
        <a
          href="#how-it-works"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          How it works
        </a>
        <button
          onClick={onGetStarted}
          className="text-sm font-medium px-4 py-2 rounded-xl border border-border hover:border-foreground/20 hover:bg-card transition-all duration-200"
        >
          Get Started
        </button>
      </nav>
    </motion.header>
  );
};

export default TopBar;
