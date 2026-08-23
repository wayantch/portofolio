import React, { useEffect, useRef, useState } from 'react';

interface ChatMessage {
  id: number;
  role: 'ai' | 'user';
  text: string;
}

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

// TODO: ganti logika balasan dummy ini dengan pemanggilan AI sungguhan
const DUMMY_REPLIES = [
  'Fitur ini masih dalam pengembangan — nanti akan terhubung ke AI sungguhan untuk menjawab pertanyaan seputar portofolio ini.',
  'Menarik! Untuk saat ini saya baru tampilan dummy, belum benar-benar "berpikir" ya.',
  'Dicatat dulu ya, nanti dijawab beneran setelah AI-nya aktif.',
];

export const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'ai',
      text: 'Hai! Saya asisten AI di portofolio ini. Tanyakan apa saja seputar pengalaman, proyek, atau layanan Wayan.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyIndex = useRef(0);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = DUMMY_REPLIES[replyIndex.current % DUMMY_REPLIES.length];
      replyIndex.current += 1;
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'ai', text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className={`fixed bottom-24 right-6 z-50 w-[calc(100vw_-_3rem)] max-w-96 h-[70vh] max-h-140 flex flex-col bg-white/95 backdrop-blur-md rounded-3xl border border-primary/15 shadow-2xl matcha-glow origin-bottom-right transition-all duration-300 transform ${
        isOpen
          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 scale-75 translate-y-6 pointer-events-none'
      }`}
      role="dialog"
      aria-label="Chat dengan AI"
      aria-hidden={!isOpen}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 p-4 border-b border-primary/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
            <span className="material-symbols-outlined text-xl">smart_toy</span>
          </div>
          <div className="leading-tight">
            <div className="font-headline-sm text-[15px] font-bold text-dark-olive">Tanya AI</div>
            <div className="font-body-sm text-body-sm text-secondary flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Segera aktif
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full flex items-center justify-center text-secondary hover:bg-primary/10 hover:text-primary transition-colors"
          aria-label="Tutup chat"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] px-4 py-2.5 font-body-sm text-body-sm rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-primary text-on-primary rounded-br-md'
                  : 'bg-surface-container-low text-on-surface rounded-bl-md border border-primary/10'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-surface-container-low border border-primary/10 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce"></span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-primary/10 flex items-center gap-2 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tulis pertanyaan..."
          className="flex-1 min-w-0 bg-surface-container-low rounded-full px-4 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-secondary/60 outline-none border border-transparent focus:border-primary/30 transition-colors"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 active:scale-95 transition-all"
          aria-label="Kirim pesan"
        >
          <span className="material-symbols-outlined text-lg">send</span>
        </button>
      </div>
    </div>
  );
};

export default ChatWidget;
