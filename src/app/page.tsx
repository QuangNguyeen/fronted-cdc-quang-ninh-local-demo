// @ts-ignore
import Sidebar from "@/components/sidebar/Sidebar";

// @ts-ignore
import ChatPanel from "@/components/chat-panel/ChatPanel";

export default function HomePage() {
  return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1">
          <ChatPanel />
        </div>
      </div>
  );
}
