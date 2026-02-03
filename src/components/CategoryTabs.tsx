import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
}

interface CategoryTabsProps {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
}

const CategoryTabs = ({ categories, activeId, onSelect }: CategoryTabsProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
      {categories.map((category) => {
        const isActive = category.id === activeId;
        return (
          <motion.button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={`
              relative flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium
              transition-colors duration-200
              ${isActive 
                ? "bg-primary text-primary-foreground" 
                : "bg-card text-muted-foreground hover:text-foreground hover:bg-card/80"
              }
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {category.name}
          </motion.button>
        );
      })}
    </div>
  );
};

export default CategoryTabs;
