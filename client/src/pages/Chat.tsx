import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, MessageSquare, Users, User } from "lucide-react";
import { getChatRooms, createChatRoom } from "@/api/chat";
import { getFamilyMembers } from "@/api/family";
import { useToast } from "@/hooks/useToast";

export function Chat() {
  const [chatRooms, setChatRooms] = useState<any[]>([]);
  const [familyMembers, setFamilyMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type: "direct",
    members: [] as string[]
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      getChatRooms(),
      getFamilyMembers()
    ]).then(([roomsRes, membersRes]) => {
      setChatRooms(roomsRes.rooms);
      setFamilyMembers(membersRes.members);
      setLoading(false);
    }).catch((error) => {
      toast({
        variant: "destructive",
        title: "Error loading data",
        description: error.message
      });
      setLoading(false);
    });
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleMemberSelect = (member: string) => {
    setFormData(prev => {
      const updatedMembers = prev.members.includes(member)
        ? prev.members.filter(m => m !== member)
        : [...prev.members, member];
      return { ...prev, members: updatedMembers };
    });
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      
      // For direct chat, only one other member is allowed
      const finalMembers = formData.type === 'direct' 
        ? ['You', ...formData.members.slice(0, 1)]
        : ['You', ...formData.members];
      
      const response = await createChatRoom({
        name: formData.name || (formData.type === 'direct' ? `Chat with ${formData.members[0]}` : 'New Group Chat'),
        type: formData.type,
        members: finalMembers
      });

      if (response.success) {
        setChatRooms([...chatRooms, response.room]);
        setFormData({
          name: "",
          type: "direct",
          members: []
        });
        toast({
          title: "Chat room created",
          description: "The chat room has been created successfully."
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error creating chat room",
        description: error.message
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderChatRooms = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {chatRooms.map(room => (
          <Card 
            key={room._id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => navigate(`/chat/${room._id}`)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center space-x-2">
                {room.type === 'group' 
                  ? <Users className="h-5 w-5 text-primary" /> 
                  : <User className="h-5 w-5 text-primary" />}
                <CardTitle className="text-md font-medium">{room.name}</CardTitle>
              </div>
              <CardDescription>
                {room.type === 'group' 
                  ? `${room.members.length} members` 
                  : `Direct chat with ${room.members.filter((m: string) => m !== 'You')[0]}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {room.lastMessage ? (
                <div className="border-t pt-2">
                  <div className="flex justify-between items-start">
                    <span className="font-medium text-sm">{room.lastMessage.sender}</span>
                    <span className="text-xs text-muted-foreground">{formatTimestamp(room.lastMessage.timestamp)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{room.lastMessage.content}</p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No messages yet</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Chat</h1>
          <p className="text-muted-foreground">
            Chat with your family members.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Chat
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Chat</DialogTitle>
              <DialogDescription>
                Start a new conversation with family members.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="type">Chat Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleSelectChange("type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select chat type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="direct">Direct Message</SelectItem>
                    <SelectItem value="group">Group Chat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.type === 'group' && (
                <div className="grid gap-2">
                  <Label htmlFor="name">Group Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter group name"
                  />
                </div>
              )}

              <div className="grid gap-2">
                <Label>Select {formData.type === 'direct' ? 'Member' : 'Members'}</Label>
                <div className="grid grid-cols-2 gap-2">
                  {familyMembers.map(member => (
                    <Button
                      key={member._id}
                      type="button"
                      variant={formData.members.includes(member.name) ? "secondary" : "outline"}
                      className="justify-start"
                      onClick={() => handleMemberSelect(member.name)}
                      disabled={formData.type === 'direct' && formData.members.length >= 1 && !formData.members.includes(member.name)}
                    >
                      {member.name}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={handleSubmit}
                disabled={
                  submitting || 
                  formData.members.length === 0 || 
                  (formData.type === 'group' && !formData.name)
                }
              >
                {submitting ? "Creating..." : "Create Chat"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-full mt-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        chatRooms.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
            <h3 className="mt-4 text-lg font-medium">No chats yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Start a new conversation with your family members.
            </p>
          </div>
        ) : (
          renderChatRooms()
        )
      )}
    </div>
  );
}