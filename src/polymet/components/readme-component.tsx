import React from "react";
import { CheckCircleIcon, CodeIcon, PaletteIcon, ZapIcon } from "lucide-react";

/**
 * ReadmeComponent
 *
 * A comprehensive README display component for the chat components library.
 * Shows installation, usage, and documentation information.
 */

export function ReadmeComponent() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-12 bg-background">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-5xl font-bold text-foreground">
          Chat Components Library
        </h1>
        <p className="text-xl text-muted-foreground">
          A comprehensive collection of production-ready, reusable React
          components extracted from Figma designs.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            TypeScript
          </span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            React
          </span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Tailwind CSS
          </span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Accessible
          </span>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-foreground">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              icon: CheckCircleIcon,
              title: "Production Ready",
              description: "Fully tested and ready for production use",
            },
            {
              icon: CodeIcon,
              title: "TypeScript First",
              description: "Complete type definitions for all components",
            },
            {
              icon: PaletteIcon,
              title: "Theme Support",
              description: "Built-in light and dark mode support",
            },
            {
              icon: ZapIcon,
              title: "Performance",
              description: "Optimized for speed and efficiency",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="p-6 bg-card rounded-lg border border-border"
            >
              <feature.icon className="w-8 h-8 text-primary mb-3" />

              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Installation */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Installation</h2>
        <div className="p-4 bg-muted rounded-lg">
          <code className="text-sm text-foreground">
            npm install @polymet/chat-components
          </code>
        </div>
      </div>

      {/* Quick Start */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Quick Start</h2>
        <div className="space-y-3">
          <p className="text-foreground">
            Import and use components in your React application:
          </p>
          <pre className="p-4 bg-muted rounded-lg overflow-x-auto">
            <code className="text-sm text-foreground">
              {`import { ChatHeader, ChatInput } from '@polymet/components'

function MyChat() {
  return (
    <div>
      <ChatHeader title="My Chat" />
      <ChatInput 
        onSend={(msg) => console.log(msg)}
      />
    </div>
  )
}`}
            </code>
          </pre>
        </div>
      </div>

      {/* Components List */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Components</h2>
        <div className="space-y-3">
          {[
            {
              name: "ChatHeader",
              desc: "Header with avatar and title",
              path: "@/polymet/components/chat-header",
            },
            {
              name: "ChatMessage",
              desc: "Formatted message content",
              path: "@/polymet/components/chat-message",
            },
            {
              name: "LinkCard",
              desc: "External link preview card",
              path: "@/polymet/components/link-card",
            },
            {
              name: "VideoCard",
              desc: "Video preview with play button",
              path: "@/polymet/components/video-card",
            },
            {
              name: "MembershipCard",
              desc: "Loyalty program status",
              path: "@/polymet/components/membership-card",
            },
            {
              name: "DestinationCard",
              desc: "Travel destination card",
              path: "@/polymet/components/destination-card",
            },
            {
              name: "FeedbackButtons",
              desc: "Like/dislike reactions",
              path: "@/polymet/components/feedback-buttons",
            },
            {
              name: "ChatInput",
              desc: "Message input field",
              path: "@/polymet/components/chat-input",
            },
            {
              name: "ToastNotification",
              desc: "Temporary notifications",
              path: "@/polymet/components/toast-notification",
            },
          ].map((component, idx) => (
            <div
              key={idx}
              className="p-4 bg-card rounded-lg border border-border"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {component.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {component.desc}
                  </p>
                </div>
                <code className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {component.path}
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Props Example */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Props & Types</h2>
        <p className="text-foreground">
          All components are fully typed with TypeScript:
        </p>
        <pre className="p-4 bg-muted rounded-lg overflow-x-auto">
          <code className="text-sm text-foreground">
            {`interface ChatHeaderProps {
  title: string
  avatarUrl?: string
  className?: string
}

interface ChatInputProps {
  placeholder?: string
  onSend?: (message: string) => void
  onCameraClick?: () => void
  onLocationClick?: () => void
  showCamera?: boolean
  showLocation?: boolean
  disabled?: boolean
}`}
          </code>
        </pre>
      </div>

      {/* Customization */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Customization</h2>
        <p className="text-foreground">
          All components accept a{" "}
          <code className="px-2 py-1 bg-muted rounded text-sm">className</code>{" "}
          prop for custom styling with Tailwind CSS:
        </p>
        <pre className="p-4 bg-muted rounded-lg overflow-x-auto">
          <code className="text-sm text-foreground">
            {`<ChatHeader 
  title="Custom Chat"
  className="bg-blue-500 p-4 rounded-lg"
/>`}
          </code>
        </pre>
      </div>

      {/* State Management */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">State Management</h2>
        <p className="text-foreground">
          Several components include custom hooks for state management:
        </p>
        <pre className="p-4 bg-muted rounded-lg overflow-x-auto">
          <code className="text-sm text-foreground">
            {`// Feedback state management
const { feedback, handleLike, handleDislike } = useFeedback()

// Toast notifications
const { toast, showToast, hideToast } = useToast()

showToast('Success!', 'success')`}
          </code>
        </pre>
      </div>

      {/* Best Practices */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Best Practices</h2>
        <ul className="space-y-3">
          {[
            "Use TypeScript for better type safety and autocomplete",
            "Combine components to create complex interfaces",
            "Leverage provided hooks for state management",
            "Customize with className prop for project-specific styling",
            "Test components in both light and dark modes",
            "Ensure proper accessibility with ARIA labels",
          ].map((practice, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircleIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />

              <span className="text-foreground">{practice}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* License */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">License</h2>
        <p className="text-muted-foreground">
          MIT License - feel free to use in your projects
        </p>
      </div>
    </div>
  );
}
