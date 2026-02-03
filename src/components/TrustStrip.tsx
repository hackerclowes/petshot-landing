import { motion } from "framer-motion";

const brands = [
  { name: "BarkBox", width: 80 },
  { name: "Chewy", width: 70 },
  { name: "Petco", width: 65 },
  { name: "Wild One", width: 75 },
  { name: "Ollie", width: 55 },
];

const TrustStrip = () => {
  return (
    <motion.div
      className="flex flex-col gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
    >
      <p className="text-xs text-muted-foreground uppercase tracking-wider">
        Trusted by 50+ pet brands
      </p>
      <div className="flex items-center gap-6">
        {brands.map((brand, index) => (
          <motion.div
            key={brand.name}
            className="h-6 flex items-center justify-center text-muted-foreground/50 font-medium text-sm animate-subtle-pulse"
            style={{
              width: brand.width,
              animationDelay: `${index * 0.5}s`,
            }}
          >
            {brand.name}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TrustStrip;
