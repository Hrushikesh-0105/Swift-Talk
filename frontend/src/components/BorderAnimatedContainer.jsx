function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#172033] via-slate-800 to-[#172033] rounded-2xl border border-slate-700 flex overflow-hidden">
      {children}
    </div>
  );
}

export default BorderAnimatedContainer;

