import { motion } from "framer-motion";

interface Style {
  id: string;
  name: string;
  color: string;
}

interface StyleSelectorProps {
  styles: Style[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

const StyleSelector = ({ styles, activeIndex, onSelect }: StyleSelectorProps) => {
  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 px-1">
      {styles.map((style, index) => (
        <motion.button
          key={style.id}
          onClick={() => onSelect(index)}
          className={`
            relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden
            transition-all duration-200
            ${activeIndex === index 
              ? "ring-2 ring-primary ring-offset-2 ring-offset-background" 
              : "opacity-60 hover:opacity-90"
            }
          `}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Thumbnail preview */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: style.color }}
          />
          
          {/* Style name overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-2">
            <span className="text-[10px] font-medium text-white/90 leading-tight">
              {style.name}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
};

export default StyleSelector;
