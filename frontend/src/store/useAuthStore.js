import {apiClient,BASE_URL} from "../lib/apiClient";
import toast from "react-hot-toast";
import { io } from "socket.io-client";
import { create } from "zustand";


export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,
  socket: null,
  onlineUsers: [],

  checkAuth: async () => {
    try {
      const data = await apiClient("/auth/check");
      set({ authUser: data });
      get().connectSocket();
    } catch (err) {
      set({ authUser: null });
      console.log("useAuthStore/checkAuth error:"+err)
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (formData) => {
    set({ isSigningUp: true });
    try {
      const data = await apiClient("/auth/signup", {
        method: "POST",
        body: formData,
      });
      set({ authUser: data });
      toast.success("Account created successfully!");
      get().connectSocket();
    } catch (err) {
      toast.error(err.message);
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (formData) => {
    set({ isLoggingIn: true });
    try {
      const data = await apiClient("/auth/login", {
        method: "POST",
        credentials: "include", // important to store the cookie
        body: formData,
      });
      set({ authUser: data });
      toast.success("Logged in successfully");
      get().connectSocket();
    } catch (err) {
      toast.error(err.message);
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await apiClient("/auth/logout", { method: "POST" });
      set({ authUser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket();
    } catch (err) {
      toast.error("Error logging out:"+err);
    }
  },

  updateProfile: async (formData) => {
    try {
      const data = await apiClient("/auth/update-profile", {
        method: "PUT",
        body: formData,
      });
      set({ authUser: data });
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.message);
    }
  },

  connectSocket: () => {
    const { authUser, socket } = get();
    if (!authUser || socket?.connected) return;

    const newSocket = io(BASE_URL, { withCredentials: true });
    newSocket.connect();
    set({ socket: newSocket });

    newSocket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });
  },

  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));
