import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import { ChatComponentsDemo } from "@/polymet/pages/chat-components-demo";
import { ComponentsShowcase } from "@/polymet/pages/components-showcase";
import { BookOpenIcon, LayoutGridIcon, HomeIcon } from "lucide-react";

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-foreground">
            Chat Components Library
          </h1>
          <p className="text-xl text-muted-foreground">
            Production-ready, reusable components from Figma designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/demo"
            className="group p-8 bg-card rounded-2xl border border-border hover:border-primary transition-all hover:shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <LayoutGridIcon className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Interactive Demo
                </h2>
                <p className="text-muted-foreground">
                  See all components working together in realistic chat
                  scenarios
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/showcase"
            className="group p-8 bg-card rounded-2xl border border-border hover:border-primary transition-all hover:shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <BookOpenIcon className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Components Showcase
                </h2>
                <p className="text-muted-foreground">
                  Explore all component variants with interactive examples
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-border">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Available Components
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "ChatHeader",
              "ChatMessage",
              "LinkCard",
              "VideoCard",
              "MembershipCard",
              "DestinationCard",
              "FeedbackButtons",
              "ChatInput",
              "ToastNotification",
            ].map((component) => (
              <div
                key={component}
                className="px-3 py-2 bg-muted rounded-lg text-center"
              >
                <span className="text-sm font-medium text-foreground">
                  {component}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-border">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Features
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "TypeScript support with full type definitions",
              "Light and dark mode support",
              "Accessible and keyboard-friendly",
              "Responsive design for all devices",
              "Customizable via props",
              "State management hooks included",
              "Production-ready code",
              "Comprehensive documentation",
            ].map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />

                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <nav className="fixed top-4 left-4 z-50">
      <Link
        to="/"
        className="flex items-center gap-2 px-4 py-2 bg-card rounded-lg border border-border hover:bg-accent transition-colors shadow-lg"
      >
        <HomeIcon className="w-4 h-4 text-foreground" />

        <span className="text-sm font-medium text-foreground">Home</span>
      </Link>
    </nav>
  );
}

export default function ChatComponentsApp() {
  return (
    <Router>
      <Navigation />

      <Routes>
        <Route path="/" element={<Navigate to="/demo" replace />} />

        <Route path="/home" element={<HomePage />} />

        <Route path="/demo" element={<ChatComponentsDemo />} />

        <Route path="/showcase" element={<ComponentsShowcase />} />
      </Routes>
    </Router>
  );
}
