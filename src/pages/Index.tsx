import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import TopBar from "@/components/TopBar";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import StyleSelector from "@/components/StyleSelector";
import CategoryTabs from "@/components/CategoryTabs";
import SocialProof from "@/components/SocialProof";
import ObjectionBusters from "@/components/ObjectionBusters";
import ExamplesModal from "@/components/ExamplesModal";
import PricingModal from "@/components/PricingModal";

// Import example images
import dogToySquirrelBefore from "@/assets/examples/dog-toy-squirrel-before.jpeg";
import dogToySquirrelAfter from "@/assets/examples/dog-toy-squirrel-after.jpeg";
import petFoodBefore from "@/assets/examples/pet-food-before.jpeg";
import petFoodAfter from "@/assets/examples/pet-food-after.jpeg";

const SIGNUP_URL = "#signup";

// Categories for pet products
const categories = [
  { id: "dog-toys", name: "Dog Toys" },
  { id: "cat-products", name: "Cat Products" },
  { id: "pet-food", name: "Pet Food" },
  { id: "accessories", name: "Accessories" },
  { id: "beds", name: "Furniture" },
];

// Style options
const styles = [
  { id: "lifestyle", name: "Lifestyle", description: "Home setting with pet", previewEmoji: "🏠" },
  { id: "studio", name: "Studio Pro", description: "Dramatic lighting", previewEmoji: "📸" },
  { id: "outdoor", name: "Outdoor", description: "Natural daylight", previewEmoji: "🌿" },
  { id: "seasonal", name: "Seasonal", description: "Holiday themed", previewEmoji: "🎄" },
  { id: "minimal", name: "Minimal", description: "Clean editorial", previewEmoji: "✨" },
];

// Example transformations per category
const examples = [
  // Dog Toys
  { id: "dt-lifestyle", categoryId: "dog-toys", styleId: "lifestyle", beforeImage: dogToySquirrelBefore, afterImage: dogToySquirrelAfter, productName: "Squirrel Plush Toy", styleName: "Lifestyle", styleDetail: "Golden Hour" },
  { id: "dt-studio", categoryId: "dog-toys", styleId: "studio", beforeImage: "", afterImage: "", productName: "Squirrel Plush Toy", styleName: "Studio Pro", styleDetail: "Clean White" },
  { id: "dt-outdoor", categoryId: "dog-toys", styleId: "outdoor", beforeImage: "", afterImage: "", productName: "Squirrel Plush Toy", styleName: "Outdoor", styleDetail: "Natural Light" },
  { id: "dt-seasonal", categoryId: "dog-toys", styleId: "seasonal", beforeImage: "", afterImage: "", productName: "Squirrel Plush Toy", styleName: "Seasonal", styleDetail: "Holiday Warm" },
  { id: "dt-minimal", categoryId: "dog-toys", styleId: "minimal", beforeImage: "", afterImage: "", productName: "Squirrel Plush Toy", styleName: "Minimal", styleDetail: "Soft Neutral" },
  // Cat Products
  { id: "cp-lifestyle", categoryId: "cat-products", styleId: "lifestyle", beforeImage: "", afterImage: "", productName: "Cat Scratcher", styleName: "Lifestyle", styleDetail: "Modern Apartment" },
  { id: "cp-studio", categoryId: "cat-products", styleId: "studio", beforeImage: "", afterImage: "", productName: "Cat Scratcher", styleName: "Studio Pro", styleDetail: "Dramatic Lighting" },
  { id: "cp-outdoor", categoryId: "cat-products", styleId: "outdoor", beforeImage: "", afterImage: "", productName: "Cat Scratcher", styleName: "Outdoor", styleDetail: "Garden Scene" },
  { id: "cp-seasonal", categoryId: "cat-products", styleId: "seasonal", beforeImage: "", afterImage: "", productName: "Cat Scratcher", styleName: "Seasonal", styleDetail: "Cozy Winter" },
  { id: "cp-minimal", categoryId: "cat-products", styleId: "minimal", beforeImage: "", afterImage: "", productName: "Cat Scratcher", styleName: "Minimal", styleDetail: "Clean Lines" },
  // Pet Food
  { id: "pf-lifestyle", categoryId: "pet-food", styleId: "lifestyle", beforeImage: petFoodBefore, afterImage: petFoodAfter, productName: "Premium Kibble", styleName: "Lifestyle", styleDetail: "Kitchen Setting" },
  { id: "pf-studio", categoryId: "pet-food", styleId: "studio", beforeImage: "", afterImage: "", productName: "Premium Kibble", styleName: "Studio Pro", styleDetail: "Ingredient Spread" },
  { id: "pf-outdoor", categoryId: "pet-food", styleId: "outdoor", beforeImage: "", afterImage: "", productName: "Premium Kibble", styleName: "Outdoor", styleDetail: "Farm Fresh" },
  { id: "pf-seasonal", categoryId: "pet-food", styleId: "seasonal", beforeImage: "", afterImage: "", productName: "Premium Kibble", styleName: "Seasonal", styleDetail: "Thanksgiving" },
  { id: "pf-minimal", categoryId: "pet-food", styleId: "minimal", beforeImage: "", afterImage: "", productName: "Premium Kibble", styleName: "Minimal", styleDetail: "Pure & Simple" },
  // Accessories
  { id: "ac-lifestyle", categoryId: "accessories", styleId: "lifestyle", beforeImage: "", afterImage: "", productName: "Leather Leash", styleName: "Lifestyle", styleDetail: "Park Walk" },
  { id: "ac-studio", categoryId: "accessories", styleId: "studio", beforeImage: "", afterImage: "", productName: "Leather Leash", styleName: "Studio Pro", styleDetail: "Product Focus" },
  { id: "ac-outdoor", categoryId: "accessories", styleId: "outdoor", beforeImage: "", afterImage: "", productName: "Leather Leash", styleName: "Outdoor", styleDetail: "Trail Adventure" },
  { id: "ac-seasonal", categoryId: "accessories", styleId: "seasonal", beforeImage: "", afterImage: "", productName: "Leather Leash", styleName: "Seasonal", styleDetail: "Spring Bloom" },
  { id: "ac-minimal", categoryId: "accessories", styleId: "minimal", beforeImage: "", afterImage: "", productName: "Leather Leash", styleName: "Minimal", styleDetail: "Flatlay" },
  // Beds
  { id: "bd-lifestyle", categoryId: "beds", styleId: "lifestyle", beforeImage: "", afterImage: "", productName: "Orthopedic Pet Bed", styleName: "Lifestyle", styleDetail: "Cozy Corner" },
  { id: "bd-studio", categoryId: "beds", styleId: "studio", beforeImage: "", afterImage: "", productName: "Orthopedic Pet Bed", styleName: "Studio Pro", styleDetail: "Clean Studio" },
  { id: "bd-outdoor", categoryId: "beds", styleId: "outdoor", beforeImage: "", afterImage: "", productName: "Orthopedic Pet Bed", styleName: "Outdoor", styleDetail: "Patio Setting" },
  { id: "bd-seasonal", categoryId: "beds", styleId: "seasonal", beforeImage: "", afterImage: "", productName: "Orthopedic Pet Bed", styleName: "Seasonal", styleDetail: "Winter Cozy" },
  { id: "bd-minimal", categoryId: "beds", styleId: "minimal", beforeImage: "", afterImage: "", productName: "Orthopedic Pet Bed", styleName: "Minimal", styleDetail: "Scandinavian" },
];

const Index = () => {
  const [activeCategoryId, setActiveCategoryId] = useState("dog-toys");
  const [activeStyleId, setActiveStyleId] = useState("lifestyle");
  const [isExamplesOpen, setIsExamplesOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);

  // Get examples for current category
  const categoryExamples = examples.filter((e) => e.categoryId === activeCategoryId);
  
  // Get active example based on category and style
  const activeExample = categoryExamples.find((e) => e.styleId === activeStyleId) || categoryExamples[0];

  // Create styles with preview images from current category
  const stylesWithPreviews = styles.map(style => {
    const matchingExample = categoryExamples.find(e => e.styleId === style.id);
    return {
      ...style,
      previewImage: matchingExample?.afterImage || ""
    };
  });

  const handleGetStarted = () => {
    window.location.href = SIGNUP_URL;
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategoryId(categoryId);
  };

  const handleStyleChange = (styleId: string) => {
    setActiveStyleId(styleId);
  };

  return (
    <div className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-background">
      {/* Content wrapper */}
      <div className="relative z-10 h-full flex flex-col max-w-7xl mx-auto">
        <TopBar 
          onGetStarted={handleGetStarted} 
          onExamplesClick={() => setIsExamplesOpen(true)}
          onPricingClick={() => setIsPricingOpen(true)}
        />

        {/* Main content */}
        <main className="flex-1 flex flex-col lg:flex-row px-6 lg:px-16 pb-6 lg:pb-8 gap-8 lg:gap-12 overflow-y-auto lg:overflow-hidden">
          {/* Left column - Copy */}
          <div className="flex-1 lg:w-1/2 lg:flex-none flex flex-col justify-center py-4 lg:py-0">
            {/* Headline */}
            <motion.h1
              className="mb-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="block font-display text-4xl lg:text-[56px] tracking-tighter text-foreground leading-[1.1]">
                The AI photo studio
              </span>
              <span className="block font-display text-4xl lg:text-[56px] tracking-tighter text-foreground leading-[1.1] font-semibold">
                built for pet brands
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg lg:text-xl text-muted-foreground max-w-lg mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Turn basic product shots into scroll-stopping campaign visuals. 
              Photorealistic results in 10 seconds — no photographer, no studio, no hassle.
            </motion.p>

            {/* Objection busters */}
            <ObjectionBusters className="mb-6" />

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-start gap-3 mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <button
                onClick={() => setIsExamplesOpen(true)}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium text-base hover:bg-primary/90 transition-all duration-200"
              >
                See it in action
              </button>
              <button className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/50 transition-all duration-200">
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">Upload your product</span>
              </button>
            </motion.div>

            {/* Social proof */}
            <SocialProof />
          </div>

          {/* Right column - Interactive Demo */}
          <motion.div
            className="flex-1 lg:w-1/2 lg:flex-none flex flex-col justify-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Category tabs */}
            <CategoryTabs
              categories={categories}
              activeId={activeCategoryId}
              onSelect={handleCategoryChange}
            />

            {/* Before/After slider */}
            <BeforeAfterSlider
              examples={categoryExamples}
              activeExampleId={activeExample.id}
              autoPlay={false}
            />

            {/* Style selector */}
            <div className="mt-2">
            <StyleSelector
                styles={stylesWithPreviews}
                activeId={activeStyleId}
                onSelect={handleStyleChange}
              />
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <motion.footer
          className="px-6 lg:px-16 py-4 border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <div className="flex items-center justify-end">
            <div className="flex items-center gap-4">
              <Link 
                to="/privacy" 
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Privacy
              </Link>
              <Link 
                to="/terms" 
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Terms
              </Link>
            </div>
          </div>
        </motion.footer>
      </div>

      {/* Examples Modal */}
      <ExamplesModal 
        open={isExamplesOpen} 
        onOpenChange={setIsExamplesOpen} 
      />

      {/* Pricing Modal */}
      <PricingModal
        open={isPricingOpen}
        onOpenChange={setIsPricingOpen}
      />
    </div>
  );
};

export default Index;
