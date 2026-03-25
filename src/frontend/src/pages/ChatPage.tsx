import { Button } from "@/components/ui/button";
import { Bot, Mic, MicOff, Send, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useGetMessages, useSaveMessage } from "../hooks/useQueries";
import { generateAIResponse } from "../utils/aiResponder";

interface LocalMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

const QUICK_PROMPTS = [
  "How can I earn money online?",
  "Best investment for beginners?",
  "How to save ₹10,000/month?",
  "Start business with no money?",
  "How to get out of debt?",
];

function BoldText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={part}>{part.slice(2, -2)}</strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const result: React.ReactNode[] = [];
  const seen = new Map<string, number>();

  for (const line of lines) {
    const base = line.slice(0, 40) || "empty";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const key = `${base}-${count}`;

    if (!line.trim()) {
      result.push(<div key={key} className="h-2" />);
      continue;
    }
    const isBullet = line.startsWith("•") || line.startsWith("·");
    if (isBullet) {
      const cleaned = line.replace(/^[•·]\s/, "");
      result.push(
        <div key={key} className="flex gap-2 my-0.5">
          <span className="text-primary mt-0.5 text-sm">●</span>
          <span className="text-sm">
            <BoldText text={cleaned} />
          </span>
        </div>,
      );
    } else {
      result.push(
        <div key={key} className="text-sm leading-relaxed">
          <BoldText text={line} />
        </div>,
      );
    }
  }
  return result;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const msgCount = messages.length;

  const { data: backendMessages } = useGetMessages();
  const saveMessage = useSaveMessage();

  useEffect(() => {
    if (backendMessages !== undefined && !initialized) {
      const loaded: LocalMessage[] = backendMessages.map((m, i) => ({
        id: `backend-${i}`,
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
        timestamp: Number(m.timestamp),
      }));
      if (loaded.length > 0) {
        setMessages(loaded);
      } else {
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content:
              "**Hello! I'm your Money AI assistant 🤖💚**\n\nI'm here to help you with ALL money-related questions! Here's what I can guide you on:\n\n💰 **Earning Money** — Online & offline income ideas\n🏦 **Saving Money** — Cut expenses, save more\n📈 **Investing** — Grow your wealth over time\n📊 **Budgeting** — Track and manage your money\n🎓 **Learning** — Understand financial concepts\n🚀 **Zero Investment** — Start earning with no money\n\nWhat financial question can I help you with today? 🌟",
            timestamp: Date.now(),
          },
        ]);
      }
      setInitialized(true);
    }
  }, [backendMessages, initialized]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: msgCount and isTyping drive scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgCount, isTyping]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: LocalMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    saveMessage.mutate({
      content: trimmed,
      role: "user",
      timestamp: BigInt(userMsg.timestamp),
    });

    const delay = 1000 + Math.random() * 1500;
    setTimeout(() => {
      const aiContent = generateAIResponse(trimmed);
      const aiMsg: LocalMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: aiContent,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      saveMessage.mutate({
        content: aiContent,
        role: "assistant",
        timestamp: BigInt(aiMsg.timestamp),
      });
    }, delay);
  };

  const toggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in your browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="gradient-brand px-4 pt-12 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-white">
              Money AI
            </h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
              <span className="text-white/80 text-xs">Always available</span>
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-white/60 ml-auto" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-2 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "chat-bubble-user rounded-br-sm"
                    : "chat-bubble-ai rounded-bl-sm"
                }`}
              >
                {msg.role === "assistant" ? (
                  <div className="space-y-0.5">
                    {renderMarkdown(msg.content)}
                  </div>
                ) : (
                  <p className="text-sm">{msg.content}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 justify-start"
          >
            <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="chat-bubble-ai rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1 items-center h-5">
                <span className="typing-dot w-2 h-2 rounded-full bg-primary" />
                <span className="typing-dot w-2 h-2 rounded-full bg-primary" />
                <span className="typing-dot w-2 h-2 rounded-full bg-primary" />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="flex-shrink-0 text-xs bg-secondary text-secondary-foreground rounded-full px-3 py-1.5 border border-border hover:border-primary hover:text-primary transition-colors"
                data-ocid="chat.button"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input bar */}
      <div className="px-4 pb-4 pt-2 bg-background border-t border-border">
        <div className="flex gap-2 items-end">
          <button
            type="button"
            onClick={toggleVoice}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
              isListening
                ? "bg-destructive text-white animate-pulse"
                : "bg-secondary text-muted-foreground hover:text-primary"
            }`}
            data-ocid="chat.toggle"
          >
            {isListening ? (
              <MicOff className="w-5 h-5" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </button>
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask anything about money..."
              rows={1}
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring border border-border placeholder:text-muted-foreground"
              data-ocid="chat.textarea"
              style={{ minHeight: "44px", maxHeight: "120px" }}
            />
          </div>
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            size="icon"
            className="w-11 h-11 rounded-xl gradient-brand border-0 flex-shrink-0"
            data-ocid="chat.submit_button"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
