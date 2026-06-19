import { useState, useEffect, useRef } from "react";

export const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const phoneNumber = "918860573577"; // Rajan Jha's WhatsApp number

  // Draggable position state
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const hasDragged = useRef(false);

  // Initialize position in the bottom right corner once on mount
  useEffect(() => {
    const initializePosition = () => {
      const padding = 24;
      const buttonSize = 56;
      setPosition({
        x: window.innerWidth - buttonSize - padding,
        y: window.innerHeight - buttonSize - padding - (window.innerWidth < 640 ? 60 : 0), // account for mobile bottom nav height
      });
    };

    initializePosition();
    window.addEventListener("resize", initializePosition);
    return () => window.removeEventListener("resize", initializePosition);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return; // Only drag with left/primary click
    setIsDragging(true);
    hasDragged.current = false;
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;

    let newX = e.clientX - dragStart.current.x;
    let newY = e.clientY - dragStart.current.y;

    // Viewport boundaries
    const buttonSize = 56;
    const padding = 16;
    newX = Math.max(padding, Math.min(newX, window.innerWidth - buttonSize - padding));
    newY = Math.max(padding, Math.min(newY, window.innerHeight - buttonSize - padding));

    // Distance threshold to separate drag from click
    const dist = Math.sqrt(Math.pow(newX - position.x, 2) + Math.pow(newY - position.y, 2));
    if (dist > 6) {
      hasDragged.current = true;
    }

    setPosition({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);

    // If it was just a click without significant movement, toggle open/close
    if (!hasDragged.current) {
      setIsOpen(!isOpen);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    
    setMessage("");
    setIsOpen(false);
  };

  // Determine chat popup alignment side dynamically depending on button position on screen
  const isRightSide = position.x > window.innerWidth / 2;

  return (
    <div 
      className="fixed z-50 font-generalsans"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        touchAction: "none", // Prevent screen scrolling on touch devices while dragging
      }}
    >
      {/* Chatbox Popup */}
      <div
        className={`absolute bottom-16 w-80 bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 transform origin-bottom ${
          isRightSide ? "right-0" : "left-0"
        } ${
          isOpen 
            ? "scale-100 translate-y-0 opacity-100 pointer-events-auto" 
            : "scale-95 translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="bg-emerald-600/90 backdrop-blur-md px-5 py-4 flex items-center gap-3">
          <div className="relative">
            <img
              src="https://avatars.githubusercontent.com/u/138236616?v=4"
              alt="Rajan Jha"
              className="size-10 rounded-full border border-white/20 object-cover"
            />
            <span className="absolute bottom-0 right-0 size-2.5 bg-green-400 border border-emerald-600 rounded-full" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">Rajan Jha</h4>
            <p className="text-xs text-emerald-100">Online</p>
          </div>
        </div>

        {/* Message Panel */}
        <div className="p-4 bg-neutral-950/50 min-h-[100px] flex flex-col justify-end">
          <div className="bg-neutral-800 text-neutral-200 text-xs rounded-xl rounded-tl-none p-3 max-w-[85%] self-start border border-neutral-700/50 shadow-sm">
            Hi! How can I help you today? Leave a message below to start a WhatsApp chat.
          </div>
        </div>

        {/* Form Input */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-neutral-800 bg-neutral-900 flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-neutral-950 text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 border border-neutral-800 placeholder:text-neutral-500"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-neutral-800 disabled:text-neutral-600 text-white size-8 flex items-center justify-center rounded-lg transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="size-4 transform rotate-45"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </form>
      </div>

      {/* Floating Action Button (FAB) - Draggable */}
      <button
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative size-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all cursor-grab active:cursor-grabbing group active:scale-95"
      >
        <span className="absolute inset-0 rounded-full animate-ping bg-emerald-400/30 -z-10 group-hover:animate-none" />
        
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="size-6 pointer-events-none"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="size-7 pointer-events-none"
          >
            <path d="M17.472 14.382c-.022-.08-.117-.162-.285-.249-.17-.087-1.007-.497-1.162-.553-.158-.056-.273-.082-.389.09-.116.17-.448.552-.549.664-.1.113-.203.127-.372.04-.17-.088-.71-.262-1.354-.838-.501-.447-.839-.999-.937-1.167-.099-.17-.01-.262.074-.347.078-.077.172-.201.258-.3.086-.1.115-.168.172-.34.057-.175.029-.327-.014-.415-.044-.087-.389-.939-.533-1.285-.14-.34-.284-.294-.389-.299-.1-.005-.213-.005-.327-.005-.114 0-.3.043-.457.213-.157.17-.6.586-.6 1.428s.614 1.651.7 1.768c.086.117 1.21 1.848 2.931 2.593.41.177.728.282.977.362.41.13.784.112 1.08.068.33-.05 1.007-.412 1.162-.81.155-.397.155-.738.109-.81-.046-.072-.162-.116-.282-.178zm.475-6.84c-1.92-1.92-4.472-2.977-7.19-2.977-5.598 0-10.156 4.558-10.156 10.156 0 1.79.468 3.536 1.356 5.074l-1.44 5.257 5.378-1.411c1.488.811 3.167 1.24 4.887 1.24a10.129 10.129 0 0010.156-10.156c0-2.718-1.058-5.27-2.991-7.184zm-7.299 15.342c-1.522 0-3.01-.41-4.312-1.186l-.309-.183-3.2 1.026.852-3.111-.2-.319c-.848-1.349-1.297-2.909-1.297-4.512 0-4.717 3.837-8.555 8.555-8.555 2.285 0 4.433.89 6.049 2.507 1.616 1.616 2.505 3.764 2.505 6.048 0 4.717-3.837 8.555-8.552 8.555z" />
          </svg>
        )}
      </button>
    </div>
  );
};
