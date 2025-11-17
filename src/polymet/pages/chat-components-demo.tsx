import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChatHeader } from "@/polymet/components/chat-header";

// Add shimmer animation styles
const shimmerStyles = `
  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    50% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
  .animate-shimmer {
    animation: shimmer 3.5s ease-in-out infinite;
  }
`;
import {
  ChatMessage,
  ChatMessageSection,
  ChatMessageList,
} from "@/polymet/components/chat-message";
import { LinkCard } from "@/polymet/components/link-card";
import { VideoCard } from "@/polymet/components/video-card";
import { MembershipCard } from "@/polymet/components/membership-card";
import { DestinationCardGrid } from "@/polymet/components/destination-card";
import { FeedbackButtons } from "@/polymet/components/feedback-buttons";
import { ChatInput } from "@/polymet/components/chat-input";
import {
  ToastNotification,
  ToastContainer,
  useToast,
} from "@/polymet/components/toast-notification";
import { AudioPlayer } from "@/polymet/components/audio-player";

// Custom hook for typing animation with thinking state
function useTypingAnimation(text: string, speed: number = 20) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [isThinking, setIsThinking] = useState(true);

  useEffect(() => {
    setDisplayedText("");
    setIsComplete(false);
    setIsThinking(true);

    // Show "Thinking..." for 2.5 seconds before starting typing
    const thinkingTimer = setTimeout(() => {
      setIsThinking(false);
      let currentIndex = 0;

      const typingTimer = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsComplete(true);
          clearInterval(typingTimer);
        }
      }, speed);

      return () => clearInterval(typingTimer);
    }, 2500);

    return () => clearTimeout(thinkingTimer);
  }, [text, speed]);

  return { displayedText, isComplete, isThinking };
}

/**
 * ChatComponentsDemo Page
 *
 * A comprehensive demonstration page showcasing all chat-related components
 * working together in realistic scenarios based on the Figma designs.
 */

export function ChatComponentsDemo() {
  const { toast, showToast, hideToast } = useToast();
  const [activeTab, setActiveTab] = useState<
    "baggage" | "video" | "audio" | "membership" | "destinations"
  >("baggage");
  const [showCard, setShowCard] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const previousTabRef = useRef(activeTab);
  const contentAreaRef = useRef<HTMLDivElement>(null);

  // Reset animation states when tab changes
  useEffect(() => {
    if (previousTabRef.current !== activeTab) {
      setShowCard(false);
      setShowFeedback(false);
      previousTabRef.current = activeTab;
    }
  }, [activeTab]);

  // Define personal items array before using it
  const personalItems = [
    "handbag or one small briefcase",
    "one coat, cape or blanket",
    "one umbrella",
    "one pair of crutches or a walking stick",
    "one small camera or binoculars",
    "limited reading material",
    "an infant's carrying basket",
    "duty-free items",
  ];

  // Content for each tab - structured as a flat list of content blocks
  const tabContent = {
    baggage: [
      {
        type: "text",
        content:
          "You can carry hand baggage and personal items on Qatar Airways flights.",
      },
      { type: "section-heading", content: "Hand baggage allowance" },
      {
        type: "text",
        content: "Economy Class: One piece up to 7kg and 50x37x25cm.",
      },
      {
        type: "text",
        content:
          "Business Class: Two pieces up to 15kg in total and 50x37x25cm each.",
      },
      { type: "section-heading", content: "Personal items" },
      {
        type: "text",
        content:
          "You can carry personal items including but not limited to the following:",
      },
      ...personalItems.map((item) => ({
        type: "list-item" as const,
        content: item,
      })),
      {
        type: "text",
        content: "Is there anything else I can help you with, Michael?",
      },
      {
        type: "text",
        content: "You can find more information about baggage allowance on:",
      },
    ],

    video: [
      {
        type: "text",
        content: "Two pieces up to 15kg in total and 50x37x25cm each.",
      },
      { type: "section-heading", content: "Personal items" },
      {
        type: "text",
        content:
          "You can carry personal items including but not limited to the following:",
      },
      ...personalItems.map((item) => ({
        type: "list-item" as const,
        content: item,
      })),
      {
        type: "text",
        content: "Is there anything else I can help you with, Michael?",
      },
      {
        type: "text",
        content: "You can find more information about baggage allowance on:",
      },
    ],

    audio: [
      {
        type: "text",
        content: "Two pieces up to 15kg in total and 50x37x25cm each.",
      },
      { type: "section-heading", content: "Personal items" },
      {
        type: "text",
        content:
          "You can carry personal items including but not limited to the following:",
      },
      ...personalItems.map((item) => ({
        type: "list-item" as const,
        content: item,
      })),
      {
        type: "text",
        content: "Is there anything else I can help you with, Michael?",
      },
      {
        type: "text",
        content: "You can find more information about baggage allowance on:",
      },
    ],

    membership: [
      {
        type: "text",
        content: "Mr. David, here's your current membership status:",
      },
    ],

    destinations: [
      {
        type: "text",
        content:
          "Mr. David, here are some dream destinations based on your preferences:",
      },
    ],
  };

  // Combine all text for typing animation
  const currentContent = tabContent[activeTab];
  const fullText = currentContent.map((block) => block.content).join(" ");

  const { displayedText, isComplete, isThinking } = useTypingAnimation(
    fullText,
    10.5
  );

  // Calculate which blocks should be visible and their typed content
  const getVisibleBlocks = () => {
    let charCount = 0;
    const blocks = [];

    for (let i = 0; i < currentContent.length; i++) {
      const block = currentContent[i];
      const blockStart = charCount;
      const blockEnd = charCount + block.content.length;

      if (displayedText.length > blockStart) {
        const typedLength = Math.min(
          displayedText.length - blockStart,
          block.content.length
        );
        const typedContent = block.content.slice(0, typedLength);

        blocks.push({
          ...block,
          typedContent,
          isComplete: typedLength === block.content.length,
          index: i,
        });
      }

      charCount = blockEnd + 1; // +1 for space between blocks
    }

    return blocks;
  };

  const visibleBlocks = getVisibleBlocks();

  // Auto-scroll to bottom when content changes
  useEffect(() => {
    if (contentAreaRef.current) {
      contentAreaRef.current.scrollTop = contentAreaRef.current.scrollHeight;
    }
  }, [displayedText, showCard, showFeedback]);

  // Group blocks into sections for rendering
  const renderBlocks = () => {
    const elements: React.ReactNode[] = [];
    let currentSection: { heading: string; content: React.ReactNode[] } | null =
      null;
    let listItems: string[] = [];

    visibleBlocks.forEach((block, idx) => {
      if (block.type === "section-heading") {
        // Close previous list if exists
        if (listItems.length > 0 && currentSection) {
          currentSection.content.push(
            <ChatMessageList key={`list-${idx}`} items={listItems} />
          );
          listItems = [];
        }
        // Close previous section if exists
        if (currentSection) {
          elements.push(
            <ChatMessageSection
              key={`section-${elements.length}`}
              heading={currentSection.heading}
            >
              {currentSection.content}
            </ChatMessageSection>
          );
        }
        // Start new section
        currentSection = { heading: block.typedContent, content: [] };
      } else if (block.type === "text") {
        // Close any open list
        if (listItems.length > 0 && currentSection) {
          currentSection.content.push(
            <ChatMessageList key={`list-${idx}`} items={listItems} />
          );
          listItems = [];
        }

        const textElement = <p key={`text-${idx}`}>{block.typedContent}</p>;

        if (currentSection) {
          currentSection.content.push(textElement);
        } else {
          elements.push(textElement);
        }
      } else if (block.type === "list-item") {
        if (block.isComplete) {
          listItems.push(block.content);
        } else {
          // Show partially typed list item
          listItems.push(block.typedContent);
        }
      }
    });

    // Close any remaining list
    if (listItems.length > 0 && currentSection) {
      currentSection.content.push(
        <ChatMessageList key={`list-final`} items={listItems} />
      );
    }

    // Close final section
    if (currentSection) {
      elements.push(
        <ChatMessageSection
          key={`section-final`}
          heading={currentSection.heading}
        >
          {currentSection.content}
        </ChatMessageSection>
      );
    }

    return elements;
  };

  // Show card after typing is complete
  useEffect(() => {
    if (isComplete && !showCard) {
      const timer = setTimeout(() => setShowCard(true), 300);
      return () => clearTimeout(timer);
    }
  }, [isComplete, showCard]);

  // Show feedback after card appears
  useEffect(() => {
    if (showCard && !showFeedback) {
      const timer = setTimeout(() => setShowFeedback(true), 400);
      return () => clearTimeout(timer);
    }
  }, [showCard, showFeedback]);

  const destinations = [
    {
      city: "Sydney",
      price: 801,
      imageUrl: "https://assets.polymet.ai/optimistic-white-260813",
      isRecommended: true,
    },
    {
      city: "Melbourne",
      price: 801,
      imageUrl: "https://assets.polymet.ai/statutory-violet-584745",
      isRecommended: false,
    },
    {
      city: "Tokyo",
      price: 1200,
      imageUrl: "https://assets.polymet.ai/clever-olive-986380",
      isRecommended: false,
    },
  ];

  const handleFeedback = (type: "like" | "dislike") => {
    showToast("Feedback submitted", "success");
  };

  const handleSendMessage = (message: string) => {
    console.log("Sending message:", message);
    showToast("Message sent", "success");
  };

  return (
    <>
      <style>{shimmerStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
        <div className="w-[540px] mx-auto space-y-6">
          {/* Page Header */}
          <div className="space-y-4 mb-8">
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-3">
                <h1 className="text-3xl font-bold text-foreground">
                  Chat Components Demo
                </h1>
              </div>
              <p className="text-muted-foreground">
                Reusable components from Figma designs
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="space-y-2">
            <div className="flex gap-2 justify-between">
              {[
                { id: "baggage", label: "Link" },
                { id: "video", label: "Video Content" },
                { id: "audio", label: "Audio Content" },
                { id: "membership", label: "Membership" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground hover:bg-accent"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setActiveTab("destinations")}
              className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "destinations"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-accent"
              }`}
            >
              Destinations
            </button>
          </div>

          {/* Chat Container */}
          <div className="bg-card rounded-xl shadow-lg overflow-hidden border border-border">
            {/* Content Area */}
            <div
              ref={contentAreaRef}
              className="p-6 space-y-6 overflow-y-auto scrollbar-hide"
              style={{
                height: "500px",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {/* Baggage Information */}
              {activeTab === "baggage" && (
                <div className="space-y-6">
                  {isThinking ? (
                    <ChatMessage>
                      <p className="animate-shimmer bg-gradient-to-r from-foreground/30 via-foreground to-foreground/30 bg-[length:200%_100%] bg-clip-text text-transparent">
                        Thinking...
                      </p>
                    </ChatMessage>
                  ) : (
                    <ChatMessage>{renderBlocks()}</ChatMessage>
                  )}

                  {showCard && (
                    <div
                      className="transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showCard ? 1 : 0,
                        transform: showCard
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <LinkCard
                        title="Baggage Allowance"
                        url="qatarairways.com"
                        thumbnailUrl="https://assets.polymet.ai/artificial-crimson-500061"
                        onClick={() =>
                          window.open(
                            "https://www.qatarairways.com/en/baggage/allowance.html",
                            "_blank"
                          )
                        }
                      />
                    </div>
                  )}

                  {showFeedback && (
                    <div
                      className="flex justify-end transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showFeedback ? 1 : 0,
                        transform: showFeedback
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <FeedbackButtons
                        onLike={() => handleFeedback("like")}
                        onDislike={() => handleFeedback("dislike")}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Video Content */}
              {activeTab === "video" && (
                <div className="space-y-6">
                  {isThinking ? (
                    <ChatMessage>
                      <p className="animate-shimmer bg-gradient-to-r from-foreground/30 via-foreground to-foreground/30 bg-[length:200%_100%] bg-clip-text text-transparent">
                        Thinking...
                      </p>
                    </ChatMessage>
                  ) : (
                    <ChatMessage>{renderBlocks()}</ChatMessage>
                  )}

                  {showCard && (
                    <div
                      className="transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showCard ? 1 : 0,
                        transform: showCard
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <VideoCard
                        title="How to pack for the trip?"
                        thumbnailUrl="https://assets.polymet.ai/accepted-blush-509751"
                        videoUrl="https://assets.polymet.ai/sunny-silver-099467"
                        duration="2:32"
                        onPlay={() => console.log("Playing video")}
                      />
                    </div>
                  )}

                  {showFeedback && (
                    <div
                      className="flex justify-end transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showFeedback ? 1 : 0,
                        transform: showFeedback
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <FeedbackButtons
                        onLike={() => handleFeedback("like")}
                        onDislike={() => handleFeedback("dislike")}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Audio Content */}
              {activeTab === "audio" && (
                <div className="space-y-6">
                  {isThinking ? (
                    <ChatMessage>
                      <p className="animate-shimmer bg-gradient-to-r from-foreground/30 via-foreground to-foreground/30 bg-[length:200%_100%] bg-clip-text text-transparent">
                        Thinking...
                      </p>
                    </ChatMessage>
                  ) : (
                    <ChatMessage>{renderBlocks()}</ChatMessage>
                  )}

                  {showCard && (
                    <div
                      className="transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showCard ? 1 : 0,
                        transform: showCard
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <AudioPlayer
                        title="How to pack for the trip?"
                        duration="2:32"
                        backgroundImage="https://picsum.photos/seed/audio-travel/800/200"
                        onPlay={() => console.log("Playing audio")}
                        onPause={() => console.log("Paused audio")}
                      />
                    </div>
                  )}

                  {showFeedback && (
                    <div
                      className="flex justify-end transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showFeedback ? 1 : 0,
                        transform: showFeedback
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <FeedbackButtons
                        onLike={() => handleFeedback("like")}
                        onDislike={() => handleFeedback("dislike")}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Membership Status */}
              {activeTab === "membership" && (
                <div className="space-y-6">
                  {isThinking ? (
                    <ChatMessage>
                      <p className="animate-shimmer bg-gradient-to-r from-foreground/30 via-foreground to-foreground/30 bg-[length:200%_100%] bg-clip-text text-transparent">
                        Thinking...
                      </p>
                    </ChatMessage>
                  ) : (
                    <ChatMessage>
                      <p>{displayedText}</p>
                    </ChatMessage>
                  )}

                  {showCard && (
                    <div
                      className="transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showCard ? 1 : 0,
                        transform: showCard
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <MembershipCard
                        name="David John Thomas"
                        tier="Gold"
                        memberId="543694078"
                        avios={2500}
                        qpoints={170}
                      />
                    </div>
                  )}

                  {showFeedback && (
                    <div
                      className="flex justify-end transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showFeedback ? 1 : 0,
                        transform: showFeedback
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <FeedbackButtons
                        onLike={() => handleFeedback("like")}
                        onDislike={() => handleFeedback("dislike")}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Destinations */}
              {activeTab === "destinations" && (
                <div className="space-y-6">
                  {isThinking ? (
                    <ChatMessage>
                      <p className="animate-shimmer bg-gradient-to-r from-foreground/30 via-foreground to-foreground/30 bg-[length:200%_100%] bg-clip-text text-transparent">
                        Thinking...
                      </p>
                    </ChatMessage>
                  ) : (
                    <ChatMessage>
                      <p>{displayedText}</p>
                    </ChatMessage>
                  )}

                  {showCard && (
                    <div
                      className="transition-all duration-500 ease-in-out -mx-6"
                      style={{
                        opacity: showCard ? 1 : 0,
                        transform: showCard
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <div>
                        <DestinationCardGrid
                          destinations={destinations}
                          onDestinationClick={(city) =>
                            console.log("Selected:", city)
                          }
                        />
                      </div>
                    </div>
                  )}

                  {showFeedback && (
                    <div
                      className="flex justify-end transition-all duration-500 ease-in-out"
                      style={{
                        opacity: showFeedback ? 1 : 0,
                        transform: showFeedback
                          ? "translateY(0)"
                          : "translateY(20px)",
                      }}
                    >
                      <FeedbackButtons
                        onLike={() => handleFeedback("like")}
                        onDislike={() => handleFeedback("dislike")}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Input Area */}
            <div
              className="p-6"
              style={{ paddingTop: "0px", paddingBottom: "8px" }}
            >
              <div>
                <ChatInput
                  placeholder="Ask me anything about baggage"
                  onSend={handleSendMessage}
                  onCameraClick={() => console.log("Camera clicked")}
                  onLocationClick={() => console.log("Location clicked")}
                />
              </div>
            </div>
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
    </>
  );
}
