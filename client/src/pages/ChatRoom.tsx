import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Send, Image, Paperclip } from "lucide-react";
import { getChatMessages, sendChatMessage, getChatRooms } from "@/api/chat";
import { useToast } from "@/hooks/useToast";

export function ChatRoom() {
  const { roomId } = useParams<{ roomId: string }>();
  const [messages, setMessages] = useState<any[]>([]);
  const [room, setRoom] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (roomId) {
      Promise.all([
        getChatMessages(roomId),
        getChatRooms().then(res => res.rooms.find((r: any) => r._id === roomId))
      ]).then(([messagesRes, roomData]) => {
        setMessages(messagesRes.messages);
        setRoom(roomData);
        setLoading(false);
      }).catch((error) => {
        toast({
          variant: "destructive",
          title: "Error loading chat",
          description: error.message
        });
        setLoading(false);
      });
    }
  }, [roomId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !roomId) return;

    try {
      setSending(true);
      const response = await sendChatMessage(roomId, { content: message });

      if (response.success) {
        setMessages([...messages, response.message]);
        setMessage("");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error sending message",
        description: error.message
      });
    } finally {
      setSending(false);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  const groupMessagesByDate = () => {
    const groups: { [key: string]: any[] } = {};
    
    messages.forEach(message => {
      const date = formatDate(message.timestamp);
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });
    
    return groups;
  };

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const messageGroups = groupMessagesByDate();

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center mb-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/chat")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        {loading ? (
          <div className="ml-2 flex items-center">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="ml-3">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-24 mt-1" />
            </div>
          </div>
        ) : (
          <div className="ml-2 flex items-center">
            <Avatar>
              <AvatarFallback>{room?.type === 'group' ? 'G' : getInitials(room?.name)}</AvatarFallback>
            </Avatar>
            <div className="ml-3">
              <h2 className="text-lg font-medium">{room?.name}</h2>
              <p className="text-sm text-muted-foreground">
                {room?.type === 'group' 
                  ? `${room?.members?.length} members` 
                  : 'Direct Message'}
              </p>
            </div>
          </div>
        )}
      </div>

      <Card className="flex-1 overflow-y-auto mb-4">
        <CardContent className="p-4">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`flex ${i % 2 === 0 ? 'justify-end' : ''}`}>
                  <div className={`flex ${i % 2 === 0 ? 'flex-row-reverse' : ''} items-start gap-2 max-w-[80%]`}>
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div>
                      <Skeleton className="h-4 w-20 mb-1" />
                      <Skeleton className="h-16 w-60 rounded-lg" />
                      <Skeleton className="h-3 w-16 mt-1 ml-auto" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(messageGroups).map(([date, messagesForDate]) => (
                <div key={date} className="space-y-4">
                  <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-muted"></div>
                    <span className="flex-shrink mx-4 text-xs text-muted-foreground">{date}</span>
                    <div className="flex-grow border-t border-muted"></div>
                  </div>
                  
                  {messagesForDate.map((msg, index) => {
                    const isYou = msg.sender === 'You';
                    return (
                      <div key={msg._id} className={`flex ${isYou ? 'justify-end' : ''}`}>
                        <div className={`flex ${isYou ? 'flex-row-reverse' : ''} items-start gap-2 max-w-[80%]`}>
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{getInitials(msg.sender)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className={`flex items-center gap-2 ${isYou ? 'flex-row-reverse' : ''}`}>
                              <span className="text-sm font-medium">{msg.sender}</span>
                            </div>
                            <div className={`mt-1 rounded-lg p-3 ${
                              isYou 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted'
                            }`}>
                              <p className="text-sm">{msg.content}</p>
                              
                              {msg.attachments && msg.attachments.length > 0 && (
                                <div className="mt-2 space-y-2">
                                  {msg.attachments.map((attachment: any, i: number) => (
                                    <div key={i}>
                                      {attachment.type === 'image' && (
                                        <img 
                                          src={attachment.url} 
                                          alt="Attachment" 
                                          className="max-w-full rounded-md" 
                                        />
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className={`text-xs text-muted-foreground mt-1 ${isYou ? 'text-right' : ''}`}>
                              {formatTimestamp(msg.timestamp)}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </CardContent>
      </Card>

      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <Button 
          type="button" 
          variant="ghost" 
          size="icon"
          className="rounded-full"
          disabled={sending}
        >
          <Paperclip className="h-5 w-5" />
        </Button>
        <Button 
          type="button" 
          variant="ghost" 
          size="icon"
          className="rounded-full"
          disabled={sending}
        >
          <Image className="h-5 w-5" />
        </Button>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          disabled={sending || loading}
          className="flex-1"
        />
        <Button 
          type="submit" 
          size="icon" 
          disabled={sending || !message.trim() || loading}
          className="rounded-full"
        >
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </div>
  );
}