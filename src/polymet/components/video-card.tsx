import React, { useState, useEffect } from "react";
import { PlayIcon, PauseIcon } from "lucide-react";

/**
 * VideoCard Component
 *
 * A card component that displays a video thumbnail with a play button overlay
 * and duration badge. Supports click interaction to play video.
 *
 * @component
 * @example
 * ```tsx
 * <VideoCard
 *   title="How to pack for the trip?"
 *   thumbnailUrl="https://example.com/thumbnail.jpg"
 *   duration="2:32"
 *   onPlay={() => console.log('Play video')}
 * />
 * ```
 */

export interface VideoCardProps {
  /** The title of the video */
  title: string;
  /** URL for the thumbnail image (shown when paused) */
  thumbnailUrl: string;
  /** URL for the video/GIF content (shown when playing) */
  videoUrl: string;
  /** Video duration in format "M:SS" */
  duration: string;
  /** Callback when play button is clicked */
  onPlay?: () => void;
  /** Optional CSS classes */
  className?: string;
}

export function VideoCard({
  title,
  thumbnailUrl,
  videoUrl,
  duration,
  onPlay,
  className = "",
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(true);
  const [showTextElements, setShowTextElements] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  // Parse duration to seconds
  const durationInSeconds = duration
    .split(":")
    .reduce((acc, time) => 60 * acc + +time, 0);

  // Simulate video progress
  useEffect(() => {
    if (isPlaying && !showPlayButton) {
      const interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= durationInSeconds) {
            return durationInSeconds;
          }
          return prev + 0.1;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isPlaying, showPlayButton, durationInSeconds]);

  // Format time as M:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Calculate progress percentage
  const progress = (currentTime / durationInSeconds) * 100;

  const handleClick = () => {
    if (!isPlaying) {
      // Start playing
      setIsPlaying(true);
      setCurrentTime(0);

      // Animate text out immediately
      setShowTextElements(false);

      // Hide play button after brief pause icon display (300ms)
      setTimeout(() => {
        setShowPlayButton(false);
        // Force GIF to restart by reloading the image
        if (imgRef.current) {
          const currentSrc = imgRef.current.src;
          imgRef.current.src = "";
          imgRef.current.src = currentSrc;
        }
      }, 300);

      if (onPlay) {
        onPlay();
      }
    } else {
      // Stop playing - reset to initial state
      setIsPlaying(false);
      setShowPlayButton(true);
      setShowTextElements(true);
      setCurrentTime(0);
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Fullscreen clicked");
    // Fullscreen logic would go here
  };

  return (
    <div
      className={`relative w-full h-64 rounded-lg overflow-hidden group cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Video/GIF - show thumbnail when paused, GIF when playing */}
      <img
        ref={imgRef}
        src={isPlaying ? videoUrl : thumbnailUrl}
        alt={title}
        className="w-full h-full object-cover"
      />

      {/* Overlay gradient - fades out with text */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300"
        style={{ opacity: showTextElements ? 1 : 0 }}
      />

      {/* Play/Pause button - fades out after showing pause briefly */}
      {showPlayButton && (
        <div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: isPlaying && !showPlayButton ? 0 : 1 }}
        >
          <div
            className={`w-16 h-16 rounded-full bg-white flex items-center justify-center transition-all duration-200 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          >
            {isPlaying ? (
              <PauseIcon className="w-8 h-8 text-[#63013c] fill-[#63013c]" />
            ) : (
              <PlayIcon className="w-8 h-8 text-[#63013c] fill-[#63013c] ml-1" />
            )}
          </div>
        </div>
      )}

      {/* Title and duration - animate down and fade out */}
      <div
        className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between transition-all duration-300"
        style={{
          opacity: showTextElements ? 1 : 0,
          transform: showTextElements ? "translateY(0)" : "translateY(8px)",
        }}
      >
        <h4 className="text-lg font-normal text-white flex-1">{title}</h4>
        <div
          className="px-2 py-1 bg-white rounded-lg ml-4"
          style={{ backgroundColor: "#FFFFFF33" }}
        >
          <span
            className="text-base font-normal text-foreground"
            style={{ color: "#ffffff" }}
          >
            {duration}
          </span>
        </div>
      </div>

      {/* Video Controls - shown on hover when playing */}
      {isPlaying && !showPlayButton && (
        <div
          className="absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-300"
          style={{ opacity: isHovered ? 1 : 0 }}
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        >
          {/* Dark gradient overlay - black at bottom, transparent at top */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)",
            }}
          />

          <div className="flex items-center gap-3 relative z-10">
            {/* Pause Button */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
            >
              <PauseIcon className="w-5 h-5 text-white" />
            </div>

            {/* Time Elapsed */}
            <div>
              <span className="text-sm font-normal text-white">
                {formatTime(currentTime)}
              </span>
            </div>

            {/* Seek Bar */}
            <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Total Duration */}
            <div>
              <span className="text-sm font-normal text-white">{duration}</span>
            </div>

            {/* Fullscreen Button */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              onClick={handleFullscreen}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.00015 22.5008C1.90121 22.5007 1.80455 22.4714 1.72231 22.4164C1.64008 22.3614 1.5759 22.2832 1.53811 22.1918C1.50032 22.1004 1.49051 21.9997 1.50991 21.9027C1.52931 21.8057 1.57707 21.7166 1.64712 21.6467L7.77712 15.4578C7.87142 15.3667 7.99771 15.3163 8.12881 15.3174C8.25991 15.3185 8.38535 15.3712 8.47805 15.4639C8.57076 15.5566 8.62327 15.682 8.62441 15.8131C8.62555 15.9442 8.57523 16.0705 8.48415 16.1648L2.35415 22.3538C2.30771 22.4004 2.25254 22.4373 2.1918 22.4625C2.13105 22.4878 2.06592 22.5007 2.00015 22.5008Z"
                  fill="white"
                />

                <path
                  d="M1.47021 2.05903C1.47024 1.96009 1.49956 1.86343 1.55457 1.78119C1.60957 1.69896 1.68774 1.63478 1.77917 1.59699C1.87061 1.5592 1.97122 1.54939 2.06824 1.56879C2.16525 1.58819 2.25435 1.63595 2.32422 1.706L8.51318 7.836C8.60426 7.9303 8.6547 8.05659 8.65356 8.18769C8.65243 8.31879 8.59978 8.44423 8.50708 8.53693C8.41438 8.62963 8.28894 8.68215 8.15784 8.68329C8.02674 8.68443 7.90045 8.63411 7.80615 8.54303L1.61719 2.41303C1.57061 2.36659 1.53365 2.31142 1.50842 2.25068C1.4832 2.18993 1.47023 2.1248 1.47021 2.05903Z"
                  fill="white"
                />

                <path
                  d="M9.0002 22.501L2.00015 22.5008C1.86754 22.5008 1.74045 22.4484 1.64669 22.3546C1.55292 22.2608 1.5002 22.1336 1.5002 22.001V15.001C1.5002 14.8684 1.55292 14.7412 1.64669 14.6475C1.74045 14.5537 1.86759 14.501 2.0002 14.501C2.13281 14.501 2.25995 14.5537 2.35372 14.6475C2.44749 14.7412 2.5002 14.8684 2.5002 15.001V21.501H9.0002C9.13281 21.501 9.25995 21.5537 9.35372 21.6475C9.44749 21.7412 9.5002 21.8684 9.5002 22.001C9.5002 22.1336 9.44749 22.2608 9.35372 22.3546C9.25995 22.4484 9.13281 22.501 9.0002 22.501Z"
                  fill="white"
                />

                <path
                  d="M1.47023 9.05908L1.47021 2.05903C1.47021 1.92642 1.52283 1.79933 1.6166 1.70557C1.71036 1.6118 1.83763 1.55908 1.97023 1.55908H8.97023C9.10284 1.55908 9.22998 1.6118 9.32375 1.70557C9.41752 1.79933 9.47023 1.92647 9.47023 2.05908C9.47023 2.19169 9.41752 2.31883 9.32375 2.4126C9.22998 2.50637 9.10284 2.55908 8.97023 2.55908H2.47023V9.05908C2.47023 9.19169 2.41752 9.31883 2.32375 9.4126C2.22998 9.50637 2.10284 9.55908 1.97023 9.55908C1.83763 9.55908 1.71036 9.50637 1.6166 9.4126C1.52283 9.31883 1.47023 9.19169 1.47023 9.05908Z"
                  fill="white"
                />

                <path
                  d="M22.0003 1.50023C22.0992 1.50025 22.1959 1.52957 22.2781 1.58458C22.3603 1.63958 22.4245 1.71775 22.4623 1.80919C22.5001 1.90062 22.5099 2.00123 22.4905 2.09825C22.4711 2.19526 22.4233 2.28436 22.3533 2.35423L16.2233 8.54319C16.129 8.63427 16.0027 8.68471 15.8716 8.68357C15.7405 8.68244 15.6151 8.62979 15.5224 8.53709C15.4296 8.44439 15.3771 8.31895 15.376 8.18785C15.3749 8.05675 15.4252 7.93046 15.5162 7.83616L21.6463 1.6472C21.6927 1.60062 21.7479 1.56366 21.8086 1.53843C21.8694 1.51321 21.9345 1.50024 22.0003 1.50023Z"
                  fill="white"
                />

                <path
                  d="M15.0002 1.5L22.0003 1.50023C22.1329 1.50023 22.2599 1.55259 22.3537 1.64636C22.4475 1.74013 22.5002 1.86739 22.5002 2V9C22.5002 9.13261 22.4475 9.25975 22.3537 9.35352C22.2599 9.44728 22.1328 9.5 22.0002 9.5C21.8676 9.5 21.7405 9.44728 21.6467 9.35352C21.5529 9.25975 21.5002 9.13261 21.5002 9V2.5H15.0002C14.8676 2.5 14.7405 2.44728 14.6467 2.35352C14.5529 2.25975 14.5002 2.13261 14.5002 2C14.5002 1.86739 14.5529 1.74013 14.6467 1.64636C14.7405 1.55259 14.8676 1.5 15.0002 1.5Z"
                  fill="white"
                />

                <path
                  d="M22.5292 21.9419C22.5292 22.0409 22.4999 22.1375 22.4449 22.2198C22.3899 22.302 22.3117 22.3662 22.2203 22.404C22.1288 22.4418 22.0282 22.4516 21.9312 22.4322C21.8342 22.4128 21.7451 22.365 21.6752 22.295L15.4862 16.165C15.3952 16.0707 15.3447 15.9444 15.3459 15.8133C15.347 15.6822 15.3996 15.5567 15.4923 15.464C15.5851 15.3713 15.7105 15.3188 15.8416 15.3177C15.9727 15.3165 16.099 15.3669 16.1933 15.4579L22.3822 21.5879C22.4288 21.6344 22.4658 21.6896 22.491 21.7503C22.5162 21.811 22.5292 21.8762 22.5292 21.9419Z"
                  fill="white"
                />

                <path
                  d="M22.5292 14.9419L22.5292 21.9419C22.5292 22.0746 22.4766 22.2016 22.3828 22.2954C22.2891 22.3892 22.1618 22.4419 22.0292 22.4419H15.0292C14.8966 22.4419 14.7694 22.3892 14.6757 22.2954C14.5819 22.2016 14.5292 22.0745 14.5292 21.9419C14.5292 21.8093 14.5819 21.6821 14.6757 21.5884C14.7694 21.4946 14.8966 21.4419 15.0292 21.4419H21.5292V14.9419C21.5292 14.8093 21.5819 14.6821 21.6757 14.5884C21.7694 14.4946 21.8966 14.4419 22.0292 14.4419C22.1618 14.4419 22.2891 14.4946 22.3828 14.5884C22.4766 14.6821 22.5292 14.8093 22.5292 14.9419Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
