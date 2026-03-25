import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BarChart2,
  BookOpen,
  MessageCircle,
  PieChart,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import BudgetPage from "./pages/BudgetPage";
import ChatPage from "./pages/ChatPage";
import EarnPage from "./pages/EarnPage";
import InvestPage from "./pages/InvestPage";
import LearnPage from "./pages/LearnPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
});

type Tab = "chat" | "earn" | "budget" | "invest" | "learn";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "chat", label: "Chat", icon: <MessageCircle className="w-5 h-5" /> },
  { id: "earn", label: "Earn", icon: <TrendingUp className="w-5 h-5" /> },
  { id: "budget", label: "Budget", icon: <PieChart className="w-5 h-5" /> },
  { id: "invest", label: "Invest", icon: <BarChart2 className="w-5 h-5" /> },
  { id: "learn", label: "Learn", icon: <BookOpen className="w-5 h-5" /> },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("chat");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main content area */}
      <div className="flex-1 overflow-y-auto pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="min-h-full"
          >
            {activeTab === "chat" && <ChatPage />}
            {activeTab === "earn" && <EarnPage />}
            {activeTab === "budget" && <BudgetPage />}
            {activeTab === "invest" && <InvestPage />}
            {activeTab === "learn" && <LearnPage />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 bg-card border-t border-border bottom-nav z-50"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-around px-2 py-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`nav.${tab.id}.link`}
            >
              <div
                className={`transition-all ${
                  activeTab === tab.id ? "scale-110" : ""
                }`}
              >
                {tab.icon}
              </div>
              <span className="text-xs font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0.5 w-1 h-1 rounded-full bg-primary"
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Footer (branding) */}
      <div className="hidden">
        <p>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          >
            caffeine.ai
          </a>
        </p>
      </div>

      <Toaster richColors position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
