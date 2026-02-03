import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface TopBarProps {
  onGetStarted?: () => void;
}

const TopBar = ({ onGetStarted }: TopBarProps) => {
  return (
    <motion.header
      className="flex items-center justify-between px-6 lg:px-12 py-4 lg:py-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
          <span className="text-base">🐾</span>
        </div>
        <span className="font-display text-lg font-medium tracking-tight">
          PetVision
        </span>
      </Link>

      {/* Right side nav */}
      <nav className="flex items-center gap-6">
        <a
          href="#examples"
          className="hidden sm:block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          Examples
        </a>
        <a
          href="#pricing"
          className="hidden sm:block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          Pricing
        </a>
        <button
          onClick={onGetStarted}
          className="text-sm font-medium px-4 py-2 rounded-xl btn-primary-gradient text-primary-foreground hover:shadow-lg transition-all duration-200"
        >
          Get Started
        </button>
      </nav>
    </motion.header>
  );
};

export default TopBar;
