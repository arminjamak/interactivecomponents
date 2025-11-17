import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChatHeader } from "@/polymet/components/chat-header";
import {
  ChatMessage,
  ChatMessageSection,
  ChatMessageList,
} from "@/polymet/components/chat-message";
import { LinkCard } from "@/polymet/components/link-card";
import { VideoCard } from "@/polymet/components/video-card";
import { MembershipCard } from "@/polymet/components/membership-card";
import {
  DestinationCard,
  DestinationCardGrid,
} from "@/polymet/components/destination-card";
import {
  FeedbackButtons,
  useFeedback,
} from "@/polymet/components/feedback-buttons";
import { ChatInput } from "@/polymet/components/chat-input";
import {
  ToastNotification,
  ToastContainer,
  useToast,
} from "@/polymet/components/toast-notification";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  ArrowLeftIcon,
  LayoutGridIcon,
} from "lucide-react";

/**
 * ComponentsShowcase Page
 *
 * A storybook-style showcase displaying all components with their variants,
 * props, and interactive examples.
 */

interface ComponentSectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

function ComponentSection({
  title,
  description,
  children,
  defaultExpanded = false,
}: ComponentSectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-accent transition-colors"
      >
        <div className="text-left">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {isExpanded ? (
          <ChevronDownIcon className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronRightIcon className="w-5 h-5 text-muted-foreground" />
        )}
      </button>
      {isExpanded && (
        <div className="p-6 border-t border-border space-y-6">{children}</div>
      )}
    </div>
  );
}

interface VariantProps {
  title: string;
  children: React.ReactNode;
}

function Variant({ title, children }: VariantProps) {
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium text-foreground">{title}</h4>
      <div className="p-4 bg-background rounded-lg border border-border">
        {children}
      </div>
    </div>
  );
}

export function ComponentsShowcase() {
  const { toast, showToast, hideToast } = useToast();
  const { feedback, handleLike, handleDislike } = useFeedback();

  const personalItems = [
    "handbag or one small briefcase",
    "one coat, cape or blanket",
    "one umbrella",
    "one pair of crutches or a walking stick",
  ];

  const destinations = [
    {
      city: "Sydney",
      price: 801,
      imageUrl: "https://picsum.photos/seed/sydney/600/800",
      isRecommended: true,
    },
    {
      city: "Melbourne",
      price: 801,
      imageUrl: "https://picsum.photos/seed/melbourne/600/800",
    },
    {
      city: "Tokyo",
      price: 1200,
      imageUrl: "https://picsum.photos/seed/tokyo/600/800",
    },
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg border border-border hover:bg-accent transition-colors text-sm font-medium text-foreground"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Home
            </Link>
            <Link
              to="/demo"
              className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg border border-border hover:bg-accent transition-colors text-sm font-medium text-foreground"
            >
              <LayoutGridIcon className="w-4 h-4" />
              Demo
            </Link>
          </div>
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-foreground">
              Components Showcase
            </h1>
            <p className="text-lg text-muted-foreground">
              Interactive examples of all available components
            </p>
          </div>
        </div>

        {/* ChatHeader */}
        <ComponentSection
          title="ChatHeader"
          description="Header with avatar and title"
          defaultExpanded={true}
        >
          <Variant title="Default">
            <ChatHeader title="TripTalk" />
          </Variant>
          <Variant title="Custom Avatar">
            <ChatHeader
              title="Customer Support"
              avatarUrl="https://github.com/yusufhilmi.png"
            />
          </Variant>
        </ComponentSection>

        {/* ChatMessage */}
        <ComponentSection
          title="ChatMessage"
          description="Formatted message content with sections and lists"
        >
          <Variant title="Simple Message">
            <ChatMessage>
              <p>
                You can carry hand baggage and personal items on Qatar Airways
                flights.
              </p>
            </ChatMessage>
          </Variant>
          <Variant title="With Sections and Lists">
            <ChatMessage>
              <ChatMessageSection heading="Personal items">
                <p>
                  You can carry personal items including but not limited to the
                  following:
                </p>
                <ChatMessageList items={personalItems} />
              </ChatMessageSection>
            </ChatMessage>
          </Variant>
        </ComponentSection>

        {/* LinkCard */}
        <ComponentSection
          title="LinkCard"
          description="External link preview with thumbnail"
        >
          <Variant title="Default">
            <LinkCard
              title="Baggage Allowance"
              url="qatarairways.com"
              thumbnailUrl="https://picsum.photos/seed/baggage/200/160"
              onClick={() => showToast("Link clicked", "info")}
            />
          </Variant>
        </ComponentSection>

        {/* VideoCard */}
        <ComponentSection
          title="VideoCard"
          description="Video preview with play button and duration"
        >
          <Variant title="Default">
            <VideoCard
              title="How to pack for the trip?"
              thumbnailUrl="https://picsum.photos/seed/mountain/800/400"
              duration="2:32"
              onPlay={() => showToast("Video playing", "info")}
            />
          </Variant>
        </ComponentSection>

        {/* MembershipCard */}
        <ComponentSection
          title="MembershipCard"
          description="Loyalty program membership status"
        >
          <Variant title="Gold Tier">
            <MembershipCard
              name="David John Thomas"
              tier="Gold"
              memberId="543694078"
              avios={2500}
              qpoints={170}
            />
          </Variant>
          <Variant title="Platinum Tier">
            <MembershipCard
              name="Sarah Johnson"
              tier="Platinum"
              memberId="987654321"
              avios={15000}
              qpoints={450}
              backgroundImage="https://picsum.photos/seed/platinum/800/400"
            />
          </Variant>
        </ComponentSection>

        {/* DestinationCard */}
        <ComponentSection
          title="DestinationCard"
          description="Travel destination cards with pricing"
        >
          <Variant title="Single Card">
            <div className="max-w-xs">
              <DestinationCard
                city="Sydney"
                price={801}
                imageUrl="https://picsum.photos/seed/sydney/600/800"
                isRecommended={true}
                onClick={() => showToast("Sydney selected", "success")}
              />
            </div>
          </Variant>
          <Variant title="Scrollable Grid">
            <DestinationCardGrid
              destinations={destinations}
              onDestinationClick={(city) =>
                showToast(`${city} selected`, "success")
              }
            />
          </Variant>
        </ComponentSection>

        {/* FeedbackButtons */}
        <ComponentSection
          title="FeedbackButtons"
          description="Like/dislike reaction buttons"
        >
          <Variant title="Default">
            <FeedbackButtons
              onLike={() => showToast("Liked", "success")}
              onDislike={() => showToast("Disliked", "info")}
            />
          </Variant>
          <Variant title="With State Management">
            <div className="flex items-center gap-4">
              <FeedbackButtons onLike={handleLike} onDislike={handleDislike} />

              <span className="text-sm text-muted-foreground">
                Current: {feedback || "none"}
              </span>
            </div>
          </Variant>
          <Variant title="Disabled">
            <FeedbackButtons disabled={true} />
          </Variant>
        </ComponentSection>

        {/* ChatInput */}
        <ComponentSection
          title="ChatInput"
          description="Message input with action buttons"
        >
          <Variant title="Full Features">
            <ChatInput
              placeholder="Ask me anything about baggage"
              onSend={(msg) => showToast(`Sent: ${msg}`, "success")}
              onCameraClick={() => showToast("Camera clicked", "info")}
              onLocationClick={() => showToast("Location clicked", "info")}
            />
          </Variant>
          <Variant title="Minimal">
            <ChatInput
              placeholder="Type a message..."
              onSend={(msg) => showToast(`Sent: ${msg}`, "success")}
              showCamera={false}
              showLocation={false}
              showDisclaimer={false}
            />
          </Variant>
          <Variant title="Disabled">
            <ChatInput placeholder="Input is disabled" disabled={true} />
          </Variant>
        </ComponentSection>

        {/* ToastNotification */}
        <ComponentSection
          title="ToastNotification"
          description="Temporary notification messages"
        >
          <Variant title="Trigger Toasts">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => showToast("Success message", "success")}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Success
              </button>
              <button
                onClick={() => showToast("Error message", "error")}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Error
              </button>
              <button
                onClick={() => showToast("Info message", "info")}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Info
              </button>
              <button
                onClick={() => showToast("Warning message", "warning")}
                className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700"
              >
                Warning
              </button>
            </div>
          </Variant>
          <Variant title="Static Examples">
            <div className="space-y-3">
              <ToastNotification
                message="Success notification"
                variant="success"
                showIcon={true}
                duration={0}
              />

              <ToastNotification
                message="Error notification"
                variant="error"
                showIcon={true}
                duration={0}
              />

              <ToastNotification
                message="Info notification"
                variant="info"
                duration={0}
              />

              <ToastNotification
                message="Warning notification"
                variant="warning"
                showCloseButton={true}
                duration={0}
              />
            </div>
          </Variant>
        </ComponentSection>

        {/* Footer */}
        <div className="text-center pt-8 pb-4">
          <p className="text-sm text-muted-foreground">
            All components are TypeScript-based, fully typed, and support
            light/dark modes
          </p>
        </div>
      </div>

      {/* Toast Container */}
      {toast && (
        <ToastContainer position="bottom-center">
          <ToastNotification
            message={toast.message}
            variant={toast.variant}
            onClose={hideToast}
            duration={3000}
          />
        </ToastContainer>
      )}
    </div>
  );
}
