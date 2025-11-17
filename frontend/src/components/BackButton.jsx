import { ArrowLeft } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

function BackButton() {
  const { setSelectedUser } = useChatStore();

  return (
    <button
      onClick={() => setSelectedUser(null)}
      className="absolute top-4 left-4 z-10 p-2 text-slate-400 hover:text-slate-200 transition-colors md:hidden"
      aria-label="Back to chats"
    >
      <ArrowLeft className="w-6 h-6" />
    </button>
  );
}
export default BackButton;