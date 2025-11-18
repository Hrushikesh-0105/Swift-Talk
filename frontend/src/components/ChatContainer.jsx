import { useEffect, useRef } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";
import NoChatHistoryPlaceholder from "./NoChatHistoryPlaceholder";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessagesLoadingSkeleton";
import ChatMessage from "../classes/ChatMessage";

function ChatContainer() {
  const {
    selectedUser,
    getMessagesByUserId,
    messages,
    isMessagesLoading,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();

  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  // Fetch messages & subscribe
  useEffect(() => {
    if (selectedUser?._id) {
      getMessagesByUserId(selectedUser._id);
      subscribeToMessages();
    }

    return () => unsubscribeFromMessages();
  }, [selectedUser, getMessagesByUserId, subscribeToMessages, unsubscribeFromMessages]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const chatMessages = messages.map(msg => new ChatMessage(msg));

  const groupedMessages = ChatMessage.groupByDate(chatMessages);

  return (
    <>
      <ChatHeader />
      <div className="flex-1 pl-4 pr-6 md:pl-6 md:pr-8 overflow-y-auto py-4 md:py-8">
        {messages.length > 0 && !isMessagesLoading ? (
          <div className="max-w-3xl mx-auto space-y-10">
            {Object.keys(groupedMessages).map((dateKey) => (
              <div key={dateKey} className="space-y-6">
                {/* DATE LABEL */}
                <div className="flex justify-center">
                  <div className="px-4 py-1 text-xs rounded-full bg-slate-700/40 text-slate-300">
                    {groupedMessages[dateKey][0].formattedDateLabel()}
                  </div>
                </div>

                {/* MESSAGES FOR THAT DATE */}
                {groupedMessages[dateKey].map((msg) => (
                  <div
                    key={msg._id}
                    className={`chat ${msg.isFromUser(authUser._id) ? "chat-end" : "chat-start"}`}
                  >
                    <div
                      className={`chat-bubble relative break-all ${
                        msg.isFromUser(authUser._id)
                          ? "bg-cyan-600 text-white"
                          : "bg-slate-800 text-slate-200"
                      }`}
                    >
                      {msg.hasImage() && (
                        // Limit image width on mobile to prevent overflow
                        <img
                          src={msg.image}
                          alt="Shared"
                          className="rounded-lg h-48 object-cover max-w-full"
                        />
                      )}
                      {msg.hasText() && <p className="mt-2">{msg.text}</p>}
                      <p className="text-xs mt-1 opacity-75">{msg.formattedTime()}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <div ref={messageEndRef} />
          </div>
        ) : isMessagesLoading ? (
          <MessagesLoadingSkeleton />
        ) : (
          <NoChatHistoryPlaceholder name={selectedUser?.fullName} />
        )}
      </div>

      <MessageInput />
    </>
  );
}

export default ChatContainer;