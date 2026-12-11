import {
  CallControls,
  CallingState,
  SpeakerLayout,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import {
  Loader2Icon,
  MaximizeIcon,
  MessageSquareIcon,
  MinimizeIcon,
  UsersIcon,
  XIcon,
} from "./icons/ModernIcons";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Channel, Chat, MessageInput, MessageList, Thread, Window } from "stream-chat-react";
import { useTheme } from "../context/ThemeProvider";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/v2/index.css";
import "../styles/stream-overrides.css";

function VideoCallUI({
  chatClient,
  channel,
  isFloating = false,
  canToggleLayout = false,
  isDocked = false,
  onToggleLayout,
}) {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { useCallCallingState, useParticipantCount } = useCallStateHooks();
  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (callingState === CallingState.JOINING) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Loader2Icon className="w-8 h-8 mx-auto animate-spin text-primary mb-3" />
          <p className="text-sm text-base-content/75">Joining call...</p>
        </div>
      </div>
    );
  }

  const chatTheme = isDark ? "str-chat__theme-dark" : "str-chat__theme-light";
  const headerPadding = isFloating ? "px-2.5 py-1.5" : "px-4 py-2";
  const controlsPadding = isFloating ? "py-1.5 px-2" : "py-2 px-4";
  const chatWidthClass = isFloating ? "w-full" : "w-80 max-w-full";

  return (
    <div className="h-full flex flex-col relative str-video">
      <div
        className={`flex items-center justify-between ${headerPadding} bg-base-200 border-b border-base-300 shrink-0`}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-base-content/80">
          <UsersIcon className="size-4 text-primary video-header-icon" />
          <span>
            {participantCount} <span className="video-header-label">{participantCount === 1 ? "participant" : "participants"}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {canToggleLayout && onToggleLayout && (
            <button
              type="button"
              onClick={onToggleLayout}
              className="btn btn-xs btn-ghost gap-1 video-header-btn"
              title={isDocked ? "Float to bottom-right" : "Move to split screen"}
            >
              {isDocked ? (
                <MinimizeIcon className="size-3.5 video-header-icon" />
              ) : (
                <MaximizeIcon className="size-3.5 video-header-icon" />
              )}
              <span className="video-header-label">{isDocked ? "Float" : "Split"}</span>
            </button>
          )}

          {chatClient && channel && (
            <button
              type="button"
              onClick={() => setIsChatOpen(!isChatOpen)}
              className={`btn btn-xs gap-1.5 video-header-btn ${isChatOpen ? "btn-primary" : "btn-ghost"}`}
              title={isChatOpen ? "Hide chat" : "Show chat"}
            >
              <MessageSquareIcon className="size-3.5 video-header-icon" />
              <span className="video-header-label">Chat</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 bg-base-100 overflow-hidden relative">
        <SpeakerLayout />

        <div
          className={`absolute bottom-2 left-0 right-0 z-10 ${controlsPadding} flex justify-center pointer-events-none`}
        >
          <div className="pointer-events-auto">
            <CallControls onLeave={() => navigate("/dashboard")} />
          </div>
        </div>
      </div>

      {chatClient && channel && isChatOpen && (
        <div
          className={`absolute top-0 right-0 bottom-0 z-20 ${chatWidthClass} flex flex-col bg-base-100 border-l border-base-300`}
        >
          <div className="bg-base-200 px-4 py-2.5 border-b border-base-300 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-base-content">Session Chat</h3>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-base-content/60 hover:text-base-content transition-colors"
              title="Close chat"
            >
              <XIcon className="size-4" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <Chat client={chatClient} theme={`str-chat__theme-v2 ${chatTheme}`}>
              <Channel channel={channel}>
                <Window>
                  <MessageList />
                  <MessageInput />
                </Window>
                <Thread />
              </Channel>
            </Chat>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoCallUI;
