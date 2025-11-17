/**
 * Chat Components Library Documentation
 *
 * A comprehensive collection of reusable components extracted from Figma designs.
 * All components are TypeScript-based, fully typed, and support both light and dark modes.
 */

export const componentsDocumentation = {
  overview: {
    title: "Chat Components Library",
    description:
      "A collection of production-ready, reusable components for building chat interfaces",
    features: [
      "TypeScript support with full type definitions",
      "Light and dark mode support",
      "Accessible and keyboard-friendly",
      "Responsive design",
      "Customizable via props",
      "State management hooks included",
    ],
  },

  components: [
    {
      name: "ChatHeader",
      path: "@/polymet/components/chat-header",
      description:
        "A header component for chat interfaces displaying an avatar and title",
      props: {
        title: {
          type: "string",
          required: true,
          description: "The title text to display",
        },
        avatarUrl: {
          type: "string",
          required: false,
          default: "https://github.com/polymet-ai.png",
          description: "URL for the avatar image",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<ChatHeader 
  title="TripTalk" 
  avatarUrl="https://github.com/polymet-ai.png"
/>`,
      useCases: [
        "Chat interface headers",
        "User profile displays",
        "Message sender identification",
      ],
    },

    {
      name: "ChatMessage",
      path: "@/polymet/components/chat-message",
      description:
        "Displays chat messages with optional sections and formatting",
      subComponents: [
        "ChatMessageSection - Section with heading",
        "ChatMessageList - Bulleted list",
      ],

      props: {
        children: {
          type: "React.ReactNode",
          required: true,
          description: "Message content",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<ChatMessage>
  <p>Main message text</p>
  <ChatMessageSection heading="Details">
    <p>Section content</p>
  </ChatMessageSection>
  <ChatMessageList items={["Item 1", "Item 2"]} />
</ChatMessage>`,
      useCases: [
        "Chat message display",
        "Formatted content with sections",
        "Lists and structured information",
      ],
    },

    {
      name: "LinkCard",
      path: "@/polymet/components/link-card",
      description: "A card component for external link previews with thumbnail",
      props: {
        title: {
          type: "string",
          required: true,
          description: "The title of the linked content",
        },
        url: {
          type: "string",
          required: true,
          description: "The display URL (without protocol)",
        },
        thumbnailUrl: {
          type: "string",
          required: true,
          description: "URL for the thumbnail image",
        },
        onClick: {
          type: "() => void",
          required: false,
          description: "Click handler for the card",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<LinkCard
  title="Baggage Allowance"
  url="qatarairways.com"
  thumbnailUrl="https://example.com/image.jpg"
  onClick={() => window.open('https://qatarairways.com', '_blank')}
/>`,
      useCases: [
        "External link previews",
        "Resource recommendations",
        "Article references",
      ],
    },

    {
      name: "VideoCard",
      path: "@/polymet/components/video-card",
      description:
        "Video thumbnail with play button overlay and duration badge",
      props: {
        title: {
          type: "string",
          required: true,
          description: "The title of the video",
        },
        thumbnailUrl: {
          type: "string",
          required: true,
          description: "URL for the video thumbnail",
        },
        duration: {
          type: "string",
          required: true,
          description: "Video duration in format 'M:SS'",
        },
        onPlay: {
          type: "() => void",
          required: false,
          description: "Callback when play button is clicked",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<VideoCard
  title="How to pack for the trip?"
  thumbnailUrl="https://example.com/thumbnail.jpg"
  duration="2:32"
  onPlay={() => console.log('Play video')}
/>`,
      useCases: [
        "Video content previews",
        "Tutorial displays",
        "Media galleries",
      ],
    },

    {
      name: "MembershipCard",
      path: "@/polymet/components/membership-card",
      description: "Displays loyalty program membership status with points",
      props: {
        name: {
          type: "string",
          required: true,
          description: "Member's full name",
        },
        tier: {
          type: "string",
          required: true,
          description: "Membership tier (e.g., Gold, Silver, Platinum)",
        },
        memberId: {
          type: "string",
          required: true,
          description: "Membership ID number",
        },
        avios: {
          type: "number",
          required: true,
          description: "Avios points balance",
        },
        qpoints: {
          type: "number",
          required: true,
          description: "Qpoints balance",
        },
        backgroundImage: {
          type: "string",
          required: false,
          description: "Optional background image URL",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<MembershipCard
  name="David John Thomas"
  tier="Gold"
  memberId="543694078"
  avios={2500}
  qpoints={170}
/>`,
      useCases: [
        "Loyalty program status",
        "User profile cards",
        "Points balance display",
      ],
    },

    {
      name: "DestinationCard",
      path: "@/polymet/components/destination-card",
      description: "Travel destination card with image, city name, and price",
      subComponents: ["DestinationCardGrid - Horizontal scrollable grid"],

      props: {
        city: {
          type: "string",
          required: true,
          description: "City name",
        },
        price: {
          type: "number",
          required: true,
          description: "Price in currency units",
        },
        imageUrl: {
          type: "string",
          required: true,
          description: "URL for the destination image",
        },
        isRecommended: {
          type: "boolean",
          required: false,
          default: false,
          description: "Whether to show the 'Recommended' badge",
        },
        onClick: {
          type: "() => void",
          required: false,
          description: "Click handler for the card",
        },
        currency: {
          type: "string",
          required: false,
          default: "$",
          description: "Currency symbol",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<DestinationCard
  city="Sydney"
  price={801}
  imageUrl="https://example.com/sydney.jpg"
  isRecommended={true}
  onClick={() => console.log('Sydney clicked')}
/>`,
      useCases: [
        "Travel recommendations",
        "Destination browsing",
        "Price comparisons",
      ],
    },

    {
      name: "FeedbackButtons",
      path: "@/polymet/components/feedback-buttons",
      description: "Like/dislike buttons for providing feedback",
      hooks: ["useFeedback - Custom hook for managing feedback state"],

      props: {
        onLike: {
          type: "() => void",
          required: false,
          description: "Callback when like button is clicked",
        },
        onDislike: {
          type: "() => void",
          required: false,
          description: "Callback when dislike button is clicked",
        },
        initialFeedback: {
          type: "'like' | 'dislike' | null",
          required: false,
          default: null,
          description: "Initial feedback state",
        },
        disabled: {
          type: "boolean",
          required: false,
          default: false,
          description: "Whether buttons are disabled",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<FeedbackButtons
  onLike={() => console.log('Liked')}
  onDislike={() => console.log('Disliked')}
/>`,
      useCases: [
        "Message feedback",
        "Content rating",
        "User satisfaction surveys",
      ],
    },

    {
      name: "ChatInput",
      path: "@/polymet/components/chat-input",
      description: "Input field for chat messages with action buttons",
      props: {
        placeholder: {
          type: "string",
          required: false,
          default: "Ask me anything...",
          description: "Placeholder text for the input",
        },
        onSend: {
          type: "(message: string) => void",
          required: false,
          description: "Callback when message is sent",
        },
        onCameraClick: {
          type: "() => void",
          required: false,
          description: "Callback when camera button is clicked",
        },
        onLocationClick: {
          type: "() => void",
          required: false,
          description: "Callback when location button is clicked",
        },
        showCamera: {
          type: "boolean",
          required: false,
          default: true,
          description: "Whether to show the camera button",
        },
        showLocation: {
          type: "boolean",
          required: false,
          default: true,
          description: "Whether to show the location button",
        },
        showDisclaimer: {
          type: "boolean",
          required: false,
          default: true,
          description: "Whether to show the disclaimer text",
        },
        disclaimerText: {
          type: "string",
          required: false,
          description: "Custom disclaimer text",
        },
        disabled: {
          type: "boolean",
          required: false,
          default: false,
          description: "Whether the input is disabled",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `<ChatInput
  placeholder="Ask me anything about baggage"
  onSend={(message) => console.log('Sent:', message)}
  onCameraClick={() => console.log('Camera clicked')}
  onLocationClick={() => console.log('Location clicked')}
/>`,
      useCases: ["Chat message input", "Search interfaces", "Command input"],
    },

    {
      name: "ToastNotification",
      path: "@/polymet/components/toast-notification",
      description: "Toast notification for displaying temporary messages",
      subComponents: [
        "ToastContainer - Container for positioning toasts",
        "useToast - Hook for managing toast state",
      ],

      props: {
        message: {
          type: "string",
          required: true,
          description: "The message to display",
        },
        variant: {
          type: "'success' | 'error' | 'info' | 'warning'",
          required: false,
          default: "info",
          description: "Visual variant of the toast",
        },
        duration: {
          type: "number",
          required: false,
          default: 3000,
          description:
            "Duration in milliseconds before auto-dismiss (0 = no auto-dismiss)",
        },
        onClose: {
          type: "() => void",
          required: false,
          description: "Callback when toast is closed",
        },
        showCloseButton: {
          type: "boolean",
          required: false,
          default: false,
          description: "Whether to show a close button",
        },
        showIcon: {
          type: "boolean",
          required: false,
          default: false,
          description: "Whether to show an icon",
        },
        className: {
          type: "string",
          required: false,
          description: "Optional CSS classes",
        },
      },
      example: `const { toast, showToast, hideToast } = useToast()

<button onClick={() => showToast('Success!', 'success')}>
  Show Toast
</button>

{toast && (
  <ToastContainer position="bottom-center">
    <ToastNotification
      message={toast.message}
      variant={toast.variant}
      onClose={hideToast}
    />
  </ToastContainer>
)}`,
      useCases: [
        "Feedback messages",
        "Success/error notifications",
        "System alerts",
      ],
    },
  ],

  bestPractices: [
    {
      title: "Component Composition",
      description: "Combine components to create complex interfaces",
      example:
        "Use ChatMessage with LinkCard and FeedbackButtons for rich content",
    },
    {
      title: "State Management",
      description: "Use provided hooks for managing component state",
      example: "useFeedback and useToast hooks for centralized state",
    },
    {
      title: "Accessibility",
      description:
        "All components include proper ARIA labels and keyboard support",
      example: "FeedbackButtons have aria-label attributes",
    },
    {
      title: "Responsive Design",
      description: "Components adapt to different screen sizes",
      example: "DestinationCardGrid scrolls horizontally on mobile",
    },
    {
      title: "Customization",
      description: "Use className prop for custom styling",
      example: "Add custom Tailwind classes via className prop",
    },
  ],

  integrationGuide: {
    title: "Integration Guide",
    steps: [
      {
        step: 1,
        title: "Import Components",
        code: "import { ChatHeader } from '@/polymet/components/chat-header'",
      },
      {
        step: 2,
        title: "Use in Your Page",
        code: "<ChatHeader title='My Chat' />",
      },
      {
        step: 3,
        title: "Handle Events",
        code: "const handleSend = (msg) => { /* your logic */ }",
      },
      {
        step: 4,
        title: "Customize Styling",
        code: "<ChatHeader className='custom-class' />",
      },
    ],
  },
};

export default componentsDocumentation;
