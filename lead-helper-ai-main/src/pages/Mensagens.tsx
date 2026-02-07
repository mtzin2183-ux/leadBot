import { useState } from "react";
import { Search, Send, Bot, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Conversation {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string;
}

interface Message {
  id: number;
  content: string;
  sender: "user" | "bot" | "customer";
  time: string;
}

const conversations: Conversation[] = [
  {
    id: 1,
    name: "Maria Silva",
    lastMessage: "Olá, gostaria de saber mais sobre...",
    time: "5 min",
    unread: 2,
    avatar: "MS",
  },
  {
    id: 2,
    name: "João Santos",
    lastMessage: "Qual o preço do plano premium?",
    time: "15 min",
    unread: 0,
    avatar: "JS",
  },
  {
    id: 3,
    name: "Ana Costa",
    lastMessage: "Obrigada pelo atendimento!",
    time: "1h",
    unread: 0,
    avatar: "AC",
  },
  {
    id: 4,
    name: "Carlos Oliveira",
    lastMessage: "Quando vocês podem entregar?",
    time: "2h",
    unread: 1,
    avatar: "CO",
  },
  {
    id: 5,
    name: "Patricia Lima",
    lastMessage: "Perfeito, vou fechar então!",
    time: "3h",
    unread: 0,
    avatar: "PL",
  },
];

const mockMessages: Message[] = [
  {
    id: 1,
    content: "Olá! Vi o anúncio de vocês no Instagram. Quero saber mais sobre os serviços.",
    sender: "customer",
    time: "14:30",
  },
  {
    id: 2,
    content: "Olá Maria! 👋 Tudo bem? Fico feliz que você nos encontrou! Temos várias opções de serviços. Qual área te interessa mais: consultoria, desenvolvimento ou suporte?",
    sender: "bot",
    time: "14:30",
  },
  {
    id: 3,
    content: "Gostaria de saber sobre consultoria para minha empresa",
    sender: "customer",
    time: "14:32",
  },
  {
    id: 4,
    content: "Excelente escolha! Nossa consultoria é personalizada para cada negócio. Posso agendar uma reunião gratuita de 30 minutos para entender melhor suas necessidades. Qual o melhor dia e horário para você?",
    sender: "bot",
    time: "14:32",
  },
  {
    id: 5,
    content: "Pode ser amanhã às 10h?",
    sender: "customer",
    time: "14:35",
  },
];

export default function Mensagens() {
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      content: messageInput,
      sender: "user",
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages([...messages, newMessage]);
    setMessageInput("");
  };

  const selectedConv = conversations.find((c) => c.id === selectedConversation);

  return (
    <div className="h-[calc(100vh-8rem)] lg:h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold">Mensagens</h1>
        <p className="text-muted-foreground mt-1">
          Gerencie as conversas com seus leads
        </p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Conversations List */}
        <div className="w-full lg:w-80 flex flex-col glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar conversas..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={cn(
                    "w-full p-3 rounded-lg flex items-start gap-3 transition-colors text-left",
                    selectedConversation === conv.id
                      ? "bg-primary/10"
                      : "hover:bg-muted"
                  )}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-medium text-sm shrink-0">
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium truncate">{conv.name}</span>
                      <span className="text-xs text-muted-foreground">{conv.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mt-0.5">
                      {conv.lastMessage}
                    </p>
                  </div>
                  {conv.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center shrink-0">
                      {conv.unread}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="hidden lg:flex flex-1 flex-col glass-card rounded-xl overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 border-b border-border flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-medium">
              {selectedConv?.avatar}
            </div>
            <div>
              <h3 className="font-semibold">{selectedConv?.name}</h3>
              <p className="text-sm text-muted-foreground">Online</p>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-2",
                    message.sender === "customer" ? "justify-start" : "justify-end"
                  )}
                >
                  {message.sender === "customer" && (
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[70%] rounded-2xl px-4 py-2",
                      message.sender === "customer"
                        ? "bg-muted text-foreground"
                        : message.sender === "bot"
                        ? "bg-accent/10 text-foreground border border-accent/20"
                        : "bg-primary text-primary-foreground"
                    )}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p
                      className={cn(
                        "text-xs mt-1",
                        message.sender === "customer"
                          ? "text-muted-foreground"
                          : message.sender === "bot"
                          ? "text-accent"
                          : "text-primary-foreground/70"
                      )}
                    >
                      {message.time}
                      {message.sender === "bot" && " • Agente IA"}
                    </p>
                  </div>
                  {(message.sender === "bot" || message.sender === "user") && (
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                        message.sender === "bot"
                          ? "bg-accent/10"
                          : "bg-primary"
                      )}
                    >
                      {message.sender === "bot" ? (
                        <Bot className="h-4 w-4 text-accent" />
                      ) : (
                        <User className="h-4 w-4 text-primary-foreground" />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                placeholder="Digite sua mensagem..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              O agente IA responde automaticamente quando você não está disponível
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
