export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] bg-[#382F2A]/30 backdrop-blur-sm grid place-items-center p-4"
      onMouseDown={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-bold text-lg">{title}</h3>
          <button onClick={onClose} className="text-xl text-[#817970]">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
