import React, { useState, useRef, useEffect } from "react";
import { PlayIcon, PauseIcon } from "lucide-react";

/**
 * AudioPlayer Component
 *
 * An audio player component that displays a play button, title, and duration.
 * When clicked, it expands to show a seekbar for audio control.
 *
 * @component
 * @example
 * ```tsx
 * <AudioPlayer
 *   title="How to pack for the trip?"
 *   duration="2:32"
 *   audioUrl="https://example.com/audio.mp3"
 * />
 * ```
 */

export interface AudioPlayerProps {
  /** The title of the audio */
  title: string;
  /** Audio duration in format "M:SS" */
  duration: string;
  /** URL for the audio file */
  audioUrl?: string;
  /** Optional background image URL */
  backgroundImage?: string;
  /** Callback when play button is clicked */
  onPlay?: () => void;
  /** Callback when pause button is clicked */
  onPause?: () => void;
  /** Optional CSS classes */
  className?: string;
}

export function AudioPlayer({
  title,
  duration,
  audioUrl,
  backgroundImage = "https://picsum.photos/seed/audio-bg/800/200",
  onPlay,
  onPause,
  className = "",
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const seekbarRef = useRef<HTMLDivElement>(null);

  // Parse duration string to seconds
  const parseDuration = (durationStr: string): number => {
    const parts = durationStr.split(":");
    const minutes = parseInt(parts[0], 10);
    const seconds = parseInt(parts[1], 10);
    return minutes * 60 + seconds;
  };

  // Format seconds to M:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;

      const handleLoadedMetadata = () => {
        setTotalDuration(audio.duration || parseDuration(duration));
      };

      const handleTimeUpdate = () => {
        setCurrentTime(audio.currentTime);
      };

      const handleEnded = () => {
        setIsPlaying(false);
        setIsExpanded(false);
        setCurrentTime(0);
      };

      audio.addEventListener("loadedmetadata", handleLoadedMetadata);
      audio.addEventListener("timeupdate", handleTimeUpdate);
      audio.addEventListener("ended", handleEnded);

      return () => {
        audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("ended", handleEnded);
      };
    } else {
      // If no audio element, set total duration from prop
      setTotalDuration(parseDuration(duration));
    }
  }, [duration]);

  // Simulate playback progress when playing without audio element
  useEffect(() => {
    if (isPlaying && !audioRef.current) {
      const interval = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 0.1; // Update every 100ms
          const maxTime = totalDuration || parseDuration(duration);

          if (newTime >= maxTime) {
            setIsPlaying(false);
            setIsExpanded(false);
            return 0; // Reset to beginning
          }

          return newTime;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isPlaying, totalDuration, duration]);

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        onPause?.();
        setIsPlaying(false);
        setIsExpanded(false);
      } else {
        audioRef.current.play();
        onPlay?.();
        setIsPlaying(true);
        setIsExpanded(true);
      }
    } else {
      // No audio element, simulate playback
      if (isPlaying) {
        onPause?.();
        setIsPlaying(false);
        setIsExpanded(false);
      } else {
        onPlay?.();
        setIsPlaying(true);
        setIsExpanded(true);

        // If at the end, restart from beginning
        const maxTime = totalDuration || parseDuration(duration);
        if (currentTime >= maxTime) {
          setCurrentTime(0);
        }
      }
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement> | MouseEvent) => {
    if (!isExpanded || !seekbarRef.current) return;

    const rect = seekbarRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = x / rect.width;
    const newTime = percentage * (totalDuration || parseDuration(duration));

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);

    // Update drag progress immediately for smooth visual feedback
    if (isDragging) {
      setDragProgress(percentage * 100);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setIsHovering(false); // Disable hover state when dragging starts

    // Set initial drag progress
    if (seekbarRef.current) {
      const rect = seekbarRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = x / rect.width;
      setDragProgress(percentage * 100);
    }

    handleSeek(e);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && seekbarRef.current) {
      const rect = seekbarRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = x / rect.width;
      const newTime = percentage * (totalDuration || parseDuration(duration));

      // Update drag progress immediately for smooth scrubber movement
      setDragProgress(percentage * 100);

      if (audioRef.current) {
        audioRef.current.currentTime = newTime;
      }
      setCurrentTime(newTime);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseEnter = () => {
    if (!isDragging) {
      setIsHovering(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isDragging) {
      setIsHovering(false);
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging]);

  const progress = totalDuration > 0 ? (currentTime / totalDuration) * 100 : 0;
  const displayProgress = isDragging ? dragProgress : progress;

  return (
    <>
      <style>
        {`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}
      </style>
      <div
        className={`relative rounded-lg overflow-hidden bg-black ${className}`}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt={title}
            className="w-full h-full object-cover opacity-60"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
        </div>

        {/* Content */}
        <div
          className="relative flex items-center gap-4 p-4"
          style={{ paddingRight: "24px" }}
        >
          {/* Play/Pause Button */}
          <button
            onClick={handlePlayPause}
            className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform"
          >
            {isPlaying ? (
              <PauseIcon className="w-6 h-6 text-[#63013c] fill-[#63013c]" />
            ) : (
              <PlayIcon className="w-6 h-6 text-[#63013c] fill-[#63013c] ml-0.5" />
            )}
          </button>

          {/* Title and Progress */}
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <h3
              className={`text-white text-base font-normal truncate transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                isExpanded ? "-translate-y-0.5" : "translate-y-0"
              }`}
            >
              {title}
            </h3>

            {/* Seekbar with inline time - shown when expanded */}
            {isExpanded && (
              <div
                className="mt-0.5 flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_forwards]"
                style={{
                  animation: "fadeIn 0.3s ease-in-out forwards",
                }}
              >
                {/* Time Elapsed */}
                <span
                  className="text-sm text-white"
                  style={{ color: "#FFFFFF99" }}
                >
                  {formatTime(currentTime)}
                </span>

                {/* Seekbar */}
                <div
                  ref={seekbarRef}
                  className="flex-1 h-1 bg-white/30 rounded-full relative cursor-pointer"
                  onClick={handleSeek}
                  onMouseDown={handleMouseDown}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Progress Bar */}
                  <div
                    className="absolute inset-y-0 left-0 bg-white rounded-full"
                    style={{ width: `${displayProgress}%` }}
                  />

                  {/* Scrubber Knob */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg ${
                      isDragging ? "" : "transition-all duration-150"
                    }`}
                    style={{
                      left: `${displayProgress}%`,
                      transform: `translate(-50%, -50%) scale(${
                        isHovering || isDragging ? 1.25 : 1
                      })`,
                    }}
                  />
                </div>

                {/* Total Duration */}
                <span
                  className="text-sm text-white"
                  style={{ color: "#FFFFFF99" }}
                >
                  {duration}
                </span>
              </div>
            )}
          </div>

          {/* Duration - shown when collapsed */}
          {!isExpanded && (
            <div
              className="px-2 py-1 bg-white rounded-lg opacity-0 animate-[fadeIn_0.3s_ease-in-out_forwards]"
              style={{
                backgroundColor: "#FFFFFF33",
                animation: "fadeIn 0.3s ease-in-out forwards",
              }}
            >
              <span className="text-base font-normal text-white">
                {duration}
              </span>
            </div>
          )}
        </div>

        {/* Hidden audio element */}
        {audioUrl && <audio ref={audioRef} src={audioUrl} />}
      </div>
    </>
  );
}
