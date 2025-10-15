import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, Trash2, AlertCircle, Settings } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getUserDashboard, addWidget, removeWidget } from "@/api/dashboard";
import { useToast } from "@/hooks/useToast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Dashboard() {
  const [widgets, setWidgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingWidget, setAddingWidget] = useState(false);
  const [newWidgetType, setNewWidgetType] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const response = await getUserDashboard();
      setWidgets(response.widgets);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error loading dashboard",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddWidget = async () => {
    try {
      if (!newWidgetType) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Please select a widget type",
        });
        return;
      }

      setAddingWidget(true);
      const response = await addWidget({
        type: newWidgetType,
        position: { x: 0, y: 0 },
        size: { width: 2, height: 1 }
      });

      if (response.success) {
        setWidgets([...widgets, response.widget]);
        toast({
          title: "Widget added",
          description: `${newWidgetType} widget has been added to your dashboard.`,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error adding widget",
        description: error.message,
      });
    } finally {
      setAddingWidget(false);
      setNewWidgetType("");
    }
  };

  const handleRemoveWidget = async (id: string) => {
    try {
      const response = await removeWidget(id);

      if (response.success) {
        setWidgets(widgets.filter(widget => widget.id !== id));
        toast({
          title: "Widget removed",
          description: "Widget has been removed from your dashboard.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error removing widget",
        description: error.message,
      });
    }
  };

  const renderWidgetContent = (widget: any) => {
    switch (widget.type) {
      case 'chore':
        return (
          <div className="space-y-4">
            <div className="grid gap-2">
              {widget.content.data.map((chore: any) => (
                <div key={chore.id} className="flex items-center justify-between border rounded-md p-2">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${
                      chore.status === 'completed' ? 'bg-green-500' :
                      chore.status === 'in-progress' ? 'bg-amber-500' : 'bg-red-500'
                    }`} />
                    <span>{chore.title}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{chore.dueDate}</span>
                </div>
              ))}
            </div>
            <Button size="sm" variant="outline" className="w-full" onClick={() => window.location.href = '/chores'}>
              View All Chores
            </Button>
          </div>
        );

      case 'chat':
        return (
          <div className="space-y-4">
            <div className="grid gap-2">
              {widget.content.data.map((message: any) => (
                <div key={message.id} className="border rounded-md p-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{message.sender}</span>
                    <span className="text-xs text-muted-foreground">{message.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{message.message}</p>
                </div>
              ))}
            </div>
            <Button size="sm" variant="outline" className="w-full" onClick={() => window.location.href = '/chat'}>
              Open Chat
            </Button>
          </div>
        );

      case 'blog':
        return (
          <div className="space-y-4">
            <div className="grid gap-2">
              {widget.content.data.map((post: any) => (
                <div key={post.id} className="border rounded-md p-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{post.title}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">By {post.author}</span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                </div>
              ))}
            </div>
            <Button size="sm" variant="outline" className="w-full" onClick={() => window.location.href = '/blog'}>
              View All Posts
            </Button>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-full p-4">
            <p className="text-muted-foreground">Unknown widget type</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to your personalized Family Hub dashboard.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Widget
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Widget</DialogTitle>
              <DialogDescription>
                Choose the type of widget you want to add to your dashboard.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Select
                value={newWidgetType}
                onValueChange={setNewWidgetType}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select widget type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chore">Chore Widget</SelectItem>
                  <SelectItem value="chat">Chat Widget</SelectItem>
                  <SelectItem value="blog">Blog Widget</SelectItem>
                  <SelectItem value="calendar">Calendar Widget</SelectItem>
                  <SelectItem value="notes">Notes Widget</SelectItem>
                  <SelectItem value="weather">Weather Widget</SelectItem>
                  <SelectItem value="custom">Custom Widget</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button
                onClick={handleAddWidget}
                disabled={addingWidget || !newWidgetType}
              >
                {addingWidget ? "Adding..." : "Add Widget"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Widgets</TabsTrigger>
          <TabsTrigger value="chores">Chores</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="other">Other</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader className="pb-2">
                    <Skeleton className="h-5 w-40" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-24 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <>
              {widgets.length === 0 ? (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    You have no widgets. Click the "Add Widget" button to add one.
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {widgets.map((widget) => (
                    <Card key={widget.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                        <CardTitle className="text-md font-medium capitalize">
                          {widget.content.title}
                        </CardTitle>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveWidget(widget.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </CardHeader>
                      <CardContent>
                        {renderWidgetContent(widget)}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="chores" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {!loading && widgets
              .filter(widget => widget.type === 'chore')
              .map((widget) => (
                <Card key={widget.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-md font-medium capitalize">
                      {widget.content.title}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveWidget(widget.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    {renderWidgetContent(widget)}
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="communication" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {!loading && widgets
              .filter(widget => ['chat', 'blog'].includes(widget.type))
              .map((widget) => (
                <Card key={widget.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-md font-medium capitalize">
                      {widget.content.title}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveWidget(widget.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    {renderWidgetContent(widget)}
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="other" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {!loading && widgets
              .filter(widget => !['chore', 'chat', 'blog'].includes(widget.type))
              .map((widget) => (
                <Card key={widget.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-md font-medium capitalize">
                      {widget.content.title}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveWidget(widget.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    {renderWidgetContent(widget)}
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}