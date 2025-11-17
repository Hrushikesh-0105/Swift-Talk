import { MessageCircle } from "lucide-react";

function BrandHeader() {
  return (
    // Use relative positioning and a margin to sit above the main container
    // Removed fixed positioning and z-50
    <div className="flex items-center gap-2 select-none mb-8 mt-4 md:mt-0">
      <MessageCircle className="w-8 h-8 text-cyan-400" />
      <span className="text-2xl font-semibold text-white tracking-wide">
        Swift Talk
      </span>
    </div>
  );
}

export default BrandHeader;