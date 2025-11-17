import { useState, useRef } from "react";
import { LogOutIcon, VolumeOffIcon, Volume2Icon } from "lucide-react"; 
import { useAuthStore } from "../store/useAuthStore";

function ProfileHeader({ toggleSidebar }) {
  const { logout, authUser, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="p-6 pt-2 border-b border-slate-700/50 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Hamburger for mobile */}
        {toggleSidebar && (
          <button
            className="sm:hidden text-slate-200 mr-2"
            onClick={toggleSidebar}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}

        {/* Avatar */}
        <div className="avatar online">
          <button
            className="size-14 rounded-full overflow-hidden relative group"
            onClick={() => fileInputRef.current.click()}
          >
            <img
              src={selectedImg || authUser.profilePic || "/avatar.png"}
              alt="User image"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="text-white text-xs">Change</span>
            </div>
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>

        {/* User info */}
        <div>
          <h3 className="text-slate-200 font-medium text-base max-w-[180px] truncate">
            {authUser.fullName}
          </h3>
          <p className="text-slate-400 text-xs">Online</p>
        </div>
      </div>

      {/* Logout */}
      <div className="flex gap-4 items-center">
        <button
          className="text-slate-400 hover:text-slate-200 transition-colors"
          onClick={logout}
        >
          <LogOutIcon className="size-5" />
        </button>
      </div>
    </div>
  );
}

export default ProfileHeader;