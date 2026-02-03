import { motion } from "framer-motion";

interface Style {
  id: string;
  name: string;
  description: string;
  previewEmoji: string;
  previewImage?: string;
}

interface StyleSelectorProps {
  styles: Style[];
  activeId: string;
  onSelect: (id: string) => void;
}

const StyleSelector = ({ styles, activeId, onSelect }: StyleSelectorProps) => {
  return (
    <div className="space-y-2">
      <span className="text-xs text-muted-foreground font-medium">Choose your style:</span>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {styles.map((style) => {
          const isActive = style.id === activeId;
          return (
            <motion.button
              key={style.id}
              onClick={() => onSelect(style.id)}
              className={`
                relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden
                border-2 transition-all duration-200
                ${isActive 
                  ? "border-primary" 
                  : "border-border hover:border-muted-foreground/30"
                }
              `}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Preview background - show image if available, otherwise emoji */}
              <div
                className={`absolute inset-0 flex items-center justify-center ${
                  !style.previewImage && (isActive ? 'bg-primary/10' : 'bg-muted/50')
                }`}
              >
                {style.previewImage ? (
                  <img 
                    src={style.previewImage} 
                    alt={style.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl">{style.previewEmoji}</span>
                )}
              </div>
              
              {/* Style name overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent p-2 pt-6">
                <span className="text-[10px] font-medium text-background leading-tight block truncate">
                  {style.name}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default StyleSelector;
