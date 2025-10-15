import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Save, Play, Code, Eye } from "lucide-react";
import { getCustomWidgets, createCustomWidget, updateCustomWidget } from "@/api/custom-widgets";
import { useToast } from "@/hooks/useToast";

export function WidgetBuilder() {
  const { widgetId } = useParams<{ widgetId: string }>();
  const [loading, setLoading] = useState(!!widgetId);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("html");
  const [previewMode, setPreviewMode] = useState(false);
  const previewFrameRef = useRef<HTMLIFrameElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    html: "",
    css: "",
    js: ""
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (widgetId) {
      loadWidget();
    }
  }, [widgetId]);

  useEffect(() => {
    if (previewMode) {
      updatePreview();
    }
  }, [previewMode, formData]);

  const loadWidget = async () => {
    try {
      setLoading(true);
      const response = await getCustomWidgets();
      const widget = response.widgets.find((w: any) => w._id === widgetId);

      if (widget) {
        setFormData({
          name: widget.name,
          html: widget.html,
          css: widget.css,
          js: widget.js
        });
      } else {
        toast({
          variant: "destructive",
          title: "Widget not found",
          description: "The requested widget could not be found."
        });
        navigate("/widget-builder");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error loading widget",
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const updatePreview = () => {
    if (!previewFrameRef.current) return;

    const iframe = previewFrameRef.current;
    const doc = iframe.contentDocument || iframe.contentWindow?.document;

    if (doc) {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <style>${formData.css}</style>
          </head>
          <body>
            ${formData.html}
            <script>${formData.js}</script>
          </body>
        </html>
      `);
      doc.close();
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.html.trim()) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Widget name and HTML are required."
      });
      return;
    }

    try {
      setSaving(true);

      if (widgetId) {
        await updateCustomWidget(widgetId, formData);
      } else {
        await createCustomWidget(formData);
      }

      toast({
        title: "Widget saved",
        description: widgetId ? "Your widget has been updated." : "Your widget has been created."
      });
      navigate("/");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error saving widget",
        description: error.message
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold ml-2">
            {widgetId ? "Edit Widget" : "Create Widget"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? <Code className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {previewMode ? "Edit Code" : "Preview"}
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving || !formData.name.trim() || !formData.html.trim()}
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save Widget"}
          </Button>
        </div>
      </div>

      {loading ? (
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-full" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Widget Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter widget name"
                  />
                </div>

                {previewMode ? (
                  <div className="border rounded-md p-4 min-h-[400px] bg-white">
                    <iframe
                      ref={previewFrameRef}
                      title="Widget Preview"
                      className="w-full h-[400px] border-0"
                    />
                  </div>
                ) : (
                  <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList>
                      <TabsTrigger value="html">HTML</TabsTrigger>
                      <TabsTrigger value="css">CSS</TabsTrigger>
                      <TabsTrigger value="js">JavaScript</TabsTrigger>
                    </TabsList>

                    <TabsContent value="html" className="mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="html">HTML</Label>
                        <textarea
                          id="html"
                          name="html"
                          value={formData.html}
                          onChange={handleInputChange}
                          placeholder="Enter HTML code"
                          className="w-full h-[400px] font-mono p-4 border rounded-md"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="css" className="mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="css">CSS</Label>
                        <textarea
                          id="css"
                          name="css"
                          value={formData.css}
                          onChange={handleInputChange}
                          placeholder="Enter CSS code"
                          className="w-full h-[400px] font-mono p-4 border rounded-md"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="js" className="mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="js">JavaScript</Label>
                        <textarea
                          id="js"
                          name="js"
                          value={formData.js}
                          onChange={handleInputChange}
                          placeholder="Enter JavaScript code"
                          className="w-full h-[400px] font-mono p-4 border rounded-md"
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-lg">Widget Usage Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-medium">HTML</h3>
                  <p className="text-muted-foreground">
                    Create the structure of your widget using HTML elements. Example:
                  </p>
                  <pre className="bg-muted p-2 rounded-md mt-1 overflow-x-auto">
                    {`<div class="weather-widget">
  <h3>Weather</h3>
  <p>Current temperature: <span id="temp">--</span></p>
</div>`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-medium">CSS</h3>
                  <p className="text-muted-foreground">
                    Style your widget using CSS. Example:
                  </p>
                  <pre className="bg-muted p-2 rounded-md mt-1 overflow-x-auto">
                    {`.weather-widget {
  padding: 1rem;
  background-color: #e0f7fa;
  border-radius: 0.5rem;
}
.weather-widget h3 {
  margin-top: 0;
  color: #0277bd;
}`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-medium">JavaScript</h3>
                  <p className="text-muted-foreground">
                    Add interactivity with JavaScript. Example:
                  </p>
                  <pre className="bg-muted p-2 rounded-md mt-1 overflow-x-auto">
                    {`// Get temperature data
document.getElementById("temp").textContent = "78°F";

// Update every 5 seconds
setInterval(() => {
  const temp = Math.floor(Math.random() * 10) + 70;
  document.getElementById("temp").textContent = temp + "°F";
}, 5000);`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}