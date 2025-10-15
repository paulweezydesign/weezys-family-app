import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckSquare, Clock, Plus, RefreshCw, Trash2, X } from "lucide-react";
import { getAllChores, createChore, updateChore, deleteChore } from "@/api/chores";
import { getFamilyMembers } from "@/api/family";
import { useToast } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

export function ChoreBoard() {
  const [chores, setChores] = useState<any[]>([]);
  const [familyMembers, setFamilyMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    dueDate: new Date(),
    recurring: false,
    frequency: "weekly"
  });
  const { toast } = useToast();

  useEffect(() => {
    Promise.all([
      getAllChores(),
      getFamilyMembers()
    ]).then(([choresRes, membersRes]) => {
      setChores(choresRes.chores);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSwitchChange = (name: string, checked: boolean) => {
    setFormData({ ...formData, [name]: checked });
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setFormData({ ...formData, dueDate: date });
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const response = await createChore({
        title: formData.title,
        description: formData.description,
        assignedTo: formData.assignedTo,
        dueDate: formData.dueDate.toISOString().split('T')[0],
        recurring: formData.recurring,
        frequency: formData.recurring ? formData.frequency : ""
      });

      if (response.success) {
        setChores([...chores, response.chore]);
        setFormData({
          title: "",
          description: "",
          assignedTo: "",
          dueDate: new Date(),
          recurring: false,
          frequency: "weekly"
        });
        toast({
          title: "Chore created",
          description: "The chore has been added successfully."
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error creating chore",
        description: error.message
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const response = await updateChore(id, { status: newStatus });
      if (response.success) {
        setChores(chores.map(chore => 
          chore._id === id ? { ...chore, status: newStatus } : chore
        ));
        toast({
          title: "Status updated",
          description: `Chore status changed to ${newStatus}.`
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error updating status",
        description: error.message
      });
    }
  };

  const handleDeleteChore = async (id: string) => {
    try {
      const response = await deleteChore(id);
      if (response.success) {
        setChores(chores.filter(chore => chore._id !== id));
        toast({
          title: "Chore deleted",
          description: "The chore has been removed."
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error deleting chore",
        description: error.message
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'in-progress':
        return 'bg-amber-500';
      case 'pending':
      default:
        return 'bg-red-500';
    }
  };

  const renderChoreList = (statusFilter?: string) => {
    let filteredChores = chores;
    if (statusFilter) {
      filteredChores = chores.filter(chore => chore.status === statusFilter);
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredChores.map(chore => (
          <Card key={chore._id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`h-3 w-3 rounded-full ${getStatusColor(chore.status)}`} />
                  <CardTitle className="text-md font-medium">{chore.title}</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleDeleteChore(chore._id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription className="text-xs">
                Assigned to: {chore.assignedTo} | Due: {chore.dueDate}
                {chore.recurring && <span className="ml-2 flex items-center text-xs">
                  <RefreshCw className="h-3 w-3 mr-1" /> {chore.frequency}
                </span>}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{chore.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex space-x-2">
                <Button 
                  size="sm"
                  variant={chore.status === 'pending' ? 'secondary' : 'outline'}
                  onClick={() => handleStatusChange(chore._id, 'pending')}
                >
                  Pending
                </Button>
                <Button 
                  size="sm"
                  variant={chore.status === 'in-progress' ? 'secondary' : 'outline'}
                  onClick={() => handleStatusChange(chore._id, 'in-progress')}
                >
                  In Progress
                </Button>
                <Button 
                  size="sm"
                  variant={chore.status === 'completed' ? 'secondary' : 'outline'}
                  onClick={() => handleStatusChange(chore._id, 'completed')}
                >
                  Completed
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Chore Board</h1>
          <p className="text-muted-foreground">
            Manage and track family chores.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Chore
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Chore</DialogTitle>
              <DialogDescription>
                Add a new chore to the family chore board.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter chore title"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter chore description"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="assignedTo">Assign To</Label>
                <Select 
                  value={formData.assignedTo} 
                  onValueChange={(value) => handleSelectChange("assignedTo", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select family member" />
                  </SelectTrigger>
                  <SelectContent>
                    {familyMembers.map(member => (
                      <SelectItem key={member._id} value={member.name}>
                        {member.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.dueDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.dueDate ? format(formData.dueDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.dueDate}
                      onSelect={handleDateChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="recurring"
                  checked={formData.recurring}
                  onCheckedChange={(checked) => handleSwitchChange("recurring", checked)}
                />
                <Label htmlFor="recurring">Recurring Chore</Label>
              </div>
              {formData.recurring && (
                <div className="grid gap-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select 
                    value={formData.frequency} 
                    onValueChange={(value) => handleSelectChange("frequency", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="biweekly">Bi-weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button
                onClick={handleSubmit}
                disabled={submitting || !formData.title || !formData.assignedTo}
              >
                {submitting ? "Creating..." : "Create Chore"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Chores</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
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
                  <CardFooter>
                    <Skeleton className="h-10 w-full" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            renderChoreList()
          )}
        </TabsContent>

        <TabsContent value="pending" className="mt-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-4 w-full mt-2" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-16 w-full" />
                  </CardContent>
                  <CardFooter>
                    <Skeleton className="h-10 w-full" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            renderChoreList("pending")
          )}
        </TabsContent>

        <TabsContent value="in-progress" className="mt-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-16 w-full" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            </div>
          ) : (
            renderChoreList("in-progress")
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-16 w-full" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            </div>
          ) : (
            renderChoreList("completed")
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}