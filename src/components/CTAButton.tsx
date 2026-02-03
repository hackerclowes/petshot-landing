import { motion } from "framer-motion";
import { Upload } from "lucide-react";

interface CTAButtonProps {
  href?: string;
  children: React.ReactNode;
}

const CTAButton = ({ href = "#signup", children }: CTAButtonProps) => {
  return (
    <motion.a
      href={href}
      className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium text-base rounded-xl glow-primary transition-all duration-150 hover:glow-primary-intense"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      animate={{
        boxShadow: [
          "0 0 20px hsl(var(--primary) / 0.25), 0 0 40px hsl(var(--primary) / 0.15)",
          "0 0 30px hsl(var(--primary) / 0.35), 0 0 60px hsl(var(--primary) / 0.2)",
          "0 0 20px hsl(var(--primary) / 0.25), 0 0 40px hsl(var(--primary) / 0.15)",
        ],
      }}
      transition={{
        boxShadow: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      <Upload className="w-5 h-5" />
      {children}
    </motion.a>
  );
};

export default CTAButton;
