import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface TopBarProps {
  onGetStarted?: () => void;
  onExamplesClick?: () => void;
}

const TopBar = ({ onGetStarted, onExamplesClick }: TopBarProps) => {
  return (
    <motion.header
      className="flex items-center justify-between px-6 lg:px-16 py-4 lg:py-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <span className="text-base">🐾</span>
        </div>
        <span className="font-display text-lg font-medium tracking-tight text-foreground">
          PetVision
        </span>
      </Link>

      {/* Right side nav */}
      <nav className="flex items-center gap-6">
        <button
          onClick={onExamplesClick}
          className="hidden sm:block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          Examples
        </button>
        <a
          href="#pricing"
          className="hidden sm:block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          Pricing
        </a>
        <button
          onClick={onGetStarted}
          className="text-sm font-medium px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
        >
          Get Started
        </button>
      </nav>
    </motion.header>
  );
};

export default TopBar;
