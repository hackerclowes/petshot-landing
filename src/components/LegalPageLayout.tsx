import { Link } from "react-router-dom";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

const LegalPageLayout = ({ title, lastUpdated, children }: LegalPageLayoutProps) => {
  return (
    <div className="min-h-screen bg-background grain-overlay">
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="px-6 lg:px-12 py-4 lg:py-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2 w-fit group">
            <span className="text-base font-semibold tracking-tight text-foreground">
              PetShot
            </span>
            <span className="text-xs text-muted-foreground/60">
              by xShot.ai
            </span>
          </Link>
        </header>

        {/* Content */}
        <main className="flex-1 px-6 lg:px-12 py-12 lg:py-16">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-display text-3xl lg:text-4xl font-medium tracking-tighter text-foreground mb-2">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground mb-10">
              Last updated: {lastUpdated}
            </p>
            <div className="prose prose-invert max-w-none">
              {children}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="px-6 lg:px-12 py-4 border-t border-border">
          <div className="flex items-center justify-between">
            <Link 
              to="/" 
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              ← Back to home
            </Link>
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
              <Link
                to="/prohibited-use"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Prohibited Use
              </Link>
              <Link
                to="/copyright"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Copyright
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LegalPageLayout;
