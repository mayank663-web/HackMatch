import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Hash,
  Phone,
  Video,
  Pin,
  Paperclip,
  Smile,
  ArrowUp,
  Users,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BubblesBg } from "@/components/backgrounds";
import { cn } from "@/lib/utils";
import { useRef, useEffect } from "react";

const channels = [
  { id: "general", name: "general", unread: 3 },
  { id: "random", name: "random" },
  { id: "introductions", name: "introductions", unread: 1 },
  { id: "resources", name: "resources" },
];

const directMessages = [
  {
    id: "1",
    name: "Sarah Chen",
    initials: "SC",
    gradient: "from-rose to-violet",
    online: true,
  },
  {
    id: "2",
    name: "Alex Kim",
    initials: "AK",
    gradient: "from-cyan to-blue-500",
    online: true,
  },
  {
    id: "3",
    name: "Jordan Lee",
    initials: "JL",
    gradient: "from-emerald to-teal-400",
    online: false,
  },
];

const teams = [
  { id: "1", name: "AI Builders", members: 4 },
  { id: "2", name: "Web3 Squad", members: 3 },
];

const messages = [
  {
    id: "1",
    sender: "Sarah Chen",
    initials: "SC",
    gradient: "from-rose to-violet",
    content:
      "Hey! I saw your profile and I think we would make a great team for the upcoming AI hackathon!",
    time: "10:30 AM",
    isMe: false,
  },
  {
    id: "2",
    sender: "You",
    initials: "ME",
    gradient: "from-cyan to-violet",
    content:
      "Hi Sarah! Thanks for reaching out. I checked your portfolio and your design work is amazing!",
    time: "10:32 AM",
    isMe: true,
  },
  {
    id: "3",
    sender: "Sarah Chen",
    initials: "SC",
    gradient: "from-rose to-violet",
    content:
      "Thank you! I was thinking we could build something with AI-powered image generation. What do you think?",
    time: "10:35 AM",
    isMe: false,
  },
  {
    id: "4",
    sender: "You",
    initials: "ME",
    gradient: "from-cyan to-violet",
    content:
      "That sounds awesome! I have experience with the OpenAI API and we could integrate it with a really nice UI.",
    time: "10:38 AM",
    isMe: true,
  },
  {
    id: "5",
    sender: "Sarah Chen",
    initials: "SC",
    gradient: "from-rose to-violet",
    content:
      "Perfect! Should we also bring in someone with backend expertise? I know Alex is looking for a team.",
    time: "10:40 AM",
    isMe: false,
  },
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 p-3 glass rounded-xl w-fit">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-muted-foreground"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground">Sarah is typing...</span>
    </div>
  );
}

export default function ChatPage() {
  const [activeChannel, setActiveChannel] = useState("dm-1");
  const [message, setMessage] = useState("");
  const [showTyping, setShowTyping] = useState(false);
  const [chatMessages, setChatMessages] = useState(messages);
  const bottomRef = useRef(null);

  const activeContact = directMessages.find(
    (dm) => `dm-${dm.id}` === activeChannel,
  );

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      sender: "You",
      initials: "ME",
      gradient: "from-cyan to-violet",
      content: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isMe: true,
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setMessage("");
    setShowTyping(true);

    // fake reply
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "-reply",
          sender: activeContact?.name || "Bot",
          initials: activeContact?.initials || "AI",
          gradient: activeContact?.gradient || "from-violet to-cyan",
          content: "Sounds great! Let’s build something amazing 🚀",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isMe: false,
        },
      ]);
      setShowTyping(false);
    }, 1500);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  return (
    <div className="relative h-screen flex">
      <BubblesBg />

      {/* Sidebar */}
      <motion.div
        className="relative z-10 w-64 glass border-r border-border/50 flex flex-col shrink-0 hidden md:flex"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-9 bg-muted/50 border-border/50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {/* Channels */}
          <div className="mb-4">
            <h3 className="px-2 py-2 text-xs font-semibold text-muted-foreground uppercase">
              Channels
            </h3>
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setActiveChannel(channel.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-colors text-left",
                  activeChannel === channel.id
                    ? "bg-gradient-to-r from-primary/20 to-transparent text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                <Hash className="w-4 h-4" />
                <span className="flex-1 text-sm">{channel.name}</span>
                {channel.unread && (
                  <span className="px-2 py-0.5 rounded-full text-xs gradient-btn text-white">
                    {channel.unread}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Direct Messages */}
          <div className="mb-4">
            <h3 className="px-2 py-2 text-xs font-semibold text-muted-foreground uppercase">
              Direct Messages
            </h3>
            {directMessages.map((dm) => (
              <button
                key={dm.id}
                onClick={() => setActiveChannel(`dm-${dm.id}`)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-colors text-left",
                  activeChannel === `dm-${dm.id}`
                    ? "bg-gradient-to-r from-primary/20 to-transparent text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                <div className="relative">
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-br ${dm.gradient} flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {dm.initials}
                  </div>
                  {dm.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald border-2 border-background" />
                  )}
                </div>
                <span className="flex-1 text-sm">{dm.name}</span>
              </button>
            ))}
          </div>

          {/* Teams */}
          <div>
            <h3 className="px-2 py-2 text-xs font-semibold text-muted-foreground uppercase">
              Teams
            </h3>
            {teams.map((team) => (
              <button
                key={team.id}
                onClick={() => setActiveChannel(`team-${team.id}`)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-colors text-left",
                  activeChannel === `team-${team.id}`
                    ? "bg-gradient-to-r from-primary/20 to-transparent text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                <Users className="w-4 h-4" />
                <span className="flex-1 text-sm">{team.name}</span>
                <span className="text-xs text-muted-foreground">
                  {team.members}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Chat Area */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between px-6 py-4 glass border-b border-border/50"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3">
            {activeContact && (
              <>
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${activeContact.gradient} flex items-center justify-center text-white font-bold`}
                >
                  {activeContact.initials}
                </div>
                <div>
                  <div className="font-medium">{activeContact.name}</div>
                  <div className="flex items-center gap-1 text-sm text-emerald">
                    <div className="w-2 h-2 rounded-full bg-emerald" />
                    Online
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <Phone className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <Video className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <Pin className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {chatMessages.map((msg, index) => (
              <motion.div
                key={msg.id}
                className={cn("flex gap-3", msg.isMe && "flex-row-reverse")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${msg.gradient} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                >
                  {msg.initials}
                </div>
                <div className={cn("max-w-[70%]", msg.isMe && "text-right")}>
                  <div
                    className={cn(
                      "flex items-center gap-2 mb-1",
                      msg.isMe && "flex-row-reverse",
                    )}
                  >
                    <span className="text-sm font-medium">{msg.sender}</span>
                    <span className="text-xs text-muted-foreground">
                      {msg.time}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "px-4 py-2 rounded-2xl",
                      msg.isMe
                        ? "gradient-btn text-white rounded-tr-sm"
                        : "glass rounded-tl-sm",
                    )}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div ref={bottomRef} />

          {/* Typing indicator */}
          {showTyping && (
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose to-violet flex items-center justify-center text-white text-xs font-bold shrink-0">
                SC
              </div>
              <TypingIndicator />
            </motion.div>
          )}
        </div>

        {/* Input */}
        <motion.div
          className="p-4 glass border-t border-border/50"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground shrink-0"
            >
              <Paperclip className="w-5 h-5" />
            </Button>
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
              className="bg-muted/50 border-border/50"
            />
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground shrink-0"
            >
              <Smile className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              className="gradient-btn border-0 text-white shrink-0"
              onClick={handleSendMessage}
            >
              <ArrowUp className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
