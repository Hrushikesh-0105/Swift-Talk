import { create } from "zustand";
import toast from "react-hot-toast";
import {apiClient} from "../lib/apiClient";
import { useAuthStore } from "./useAuthStore";

import ChatUser from "../classes/ChatUser";
import ChatMessage from "../classes/ChatMessage";

export const useChatStore = create((set, get) => ({

  allContacts: [],
  chats: [],
  messages: [],
  activeTab: "chats",
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,

  setActiveTab: (tab) => set({ activeTab: tab }),

  setSelectedUser: (selectedUser) => {
    set({
      selectedUser: selectedUser ? new ChatUser(selectedUser) : null,
      messages: [] // clear old chat
    });
  },

  getAllContacts: async () => {
    set({ isUsersLoading: true });

    try {
      const data = await apiClient("/messages/contacts");

      set({
        allContacts: data.map((u) => new ChatUser(u)),
      });

    } catch (error) {
      toast.error(error.message || "Failed to load contacts");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMyChatPartners: async () => {
    set({ isUsersLoading: true });

    try {
      const data = await apiClient("/messages/chats");

      set({
        chats: data.map((u) => new ChatUser(u)),
      });

    } catch (error) {
      toast.error(error.message || "Failed to load chats");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessagesByUserId: async (userId) => {
    set({ isMessagesLoading: true });

    try {
      const data = await apiClient(`/messages/${userId}`);

      set({
        messages: data.map((m) => new ChatMessage(m)),
      });

    } catch (error) {
      toast.error(error.message || "Failed to load messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    const { authUser } = useAuthStore.getState();

    const tempId = `temp-${Date.now()}`;

    const chatmessage = new ChatMessage({
      _id: tempId,
      senderId: authUser._id,
      receiverId: selectedUser._id,
      text: messageData.text,
      image: messageData.image,
      isOptimistic: true,
    });

    set({ messages: [...messages, chatmessage] });

    try {
      const data = await apiClient(`/messages/send/${selectedUser._id}`, {
        method: "POST",
        body: messageData,
      });

      const msgObj = new ChatMessage(data);

      set({
        messages: [...get().messages.filter((m) => m._id !== tempId), msgObj],
      });

    } catch (error) {
      set({ messages: messages });
      toast.error(error.message || "Failed to send message");
    }
  },

  subscribeToMessages: () => {
    const { selectedUser } = get();
    if (!selectedUser) return;

    const socket = useAuthStore.getState().socket;
    if (!socket) return;

    socket.on("newMessage", (data) => {
      const isFromCurrentChat =
        data.senderId === selectedUser._id;

      if (!isFromCurrentChat) return;

      const msgObj = new ChatMessage(data);

      set({
        messages: [...get().messages, msgObj],
      });
    });
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (socket) socket.off("newMessage");
  },

}));
