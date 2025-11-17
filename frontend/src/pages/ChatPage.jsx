import { useChatStore } from "../store/useChatStore";

import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";
import BackButton from "../components/BackButton";
import BrandHeader from "../components/BrandHeader";

function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();

  return (
    // Outer container
    <div className="relative w-full max-w-6xl h-[800px] flex flex-col items-center">
      
      <div className="w-full max-w-6xl"> 
        <BrandHeader />
      </div>

      <BorderAnimatedContainer>
        {/* LEFT SIDE: CHATS/CONTACTS LIST */}
        <div
          className={`
            w-full md:w-80 bg-slate-800/50 backdrop-blur-sm flex flex-col 
            ${selectedUser ? "hidden md:flex" : "flex"} 
          `}
        >
          {/* ProfileHeader will need top margin to clear the BrandHeader */}
          <ProfileHeader /> 
          <ActiveTabSwitch />

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {activeTab === "chats" ? <ChatsList /> : <ContactList />}
          </div>
        </div>

        {/* RIGHT SIDE: CHAT CONTAINER */}
        <div
          className={`
            flex-1 flex flex-col bg-slate-900/50 backdrop-blur-sm 
            ${selectedUser ? "flex" : "hidden md:flex"}
          `}
        >
          {/* Back Button for Mobile: Visible only when a chat is open (selectedUser is truthy) */}
          {selectedUser && <BackButton />}

          {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
        </div>
      </BorderAnimatedContainer>
    </div>
  );
}
export default ChatPage;