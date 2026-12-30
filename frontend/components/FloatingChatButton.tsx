import { ChatIcon } from "./Icons";

export function FloatingChatButton() {
  const whatsappUrl =
    "https://wa.me/6281234567890?text=Halo%20Admin%20Dinas%20Kehutanan%20Kabupaten%2C%20saya%20ingin%20bertanya.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Admin melalui WhatsApp"
      className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-2.5 md:px-5 md:py-3 rounded-full bg-whatsapp-green hover:bg-whatsapp-hover text-white font-display font-semibold text-[14px] shadow-lg shadow-black/20 transition-all duration-150 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-whatsapp-green"
    >
      <ChatIcon className="w-[18px] h-[18px]" />
      <span>Chat Admin</span>
    </a>
  );
}
