import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, Check, EyeOff, Type, BellOff, Contrast, Moon, Sun } from "lucide-react";
import { getFamilyMembers, updateFamilyMemberPreferences } from "@/api/family";
import { useToast } from "@/hooks/useToast";

export function AccessibilitySettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [preferences, setPreferences] = useState({
    theme: "light",
    accessibility: {
      highContrast: false,
      largeText: false
    }
  });
  const { toast } = useToast();

  useEffect(() => {
    loadUserPreferences();
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;

    return () => {
      document.documentElement.style.fontSize = '100%';
    };
  }, [fontSize]);

  const loadUserPreferences = async () => {
    try {
      setLoading(true);
      const response = await getFamilyMembers();
      // We're just getting the current user's preferences (Roberto in this case)
      const currentUser = response.members.find((member: any) => member.name === 'Roberto');
      
      if (currentUser) {
        setPreferences(currentUser.preferences);
        setFontSize(currentUser.preferences.accessibility.largeText ? 125 : 100);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error loading preferences",
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleThemeChange = (theme: string) => {
    setPreferences((prev) => ({
      ...prev,
      theme
    }));
  };

  const handleAccessibilityChange = (key: string, value: boolean) => {
    setPreferences((prev) => ({
      ...prev,
      accessibility: {
        ...prev.accessibility,
        [key]: value
      }
    }));

    if (key === 'largeText') {
      setFontSize(value ? 125 : 100);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const response = await updateFamilyMemberPreferences('5', preferences);
      
      toast({
        title: "Settings saved",
        description: "Your accessibility preferences have been updated."
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error saving preferences",
        description: error.message
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accessibility Settings</h1>
          <p className="text-muted-foreground">
            Customize your experience to meet your accessibility needs.
          </p>
        </div>

        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </div>

      {loading ? (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Sun className="h-5 w-5 mr-2" />
                Theme
              </CardTitle>
              <CardDescription>
                Choose a theme that's easier on your eyes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  variant={preferences.theme === "light" ? "default" : "outline"}
                  className="justify-start"
                  onClick={() => handleThemeChange("light")}
                >
                  <Sun className="h-5 w-5 mr-2" />
                  Light
                  {preferences.theme === "light" && <Check className="h-4 w-4 ml-auto" />}
                </Button>
                <Button
                  variant={preferences.theme === "dark" ? "default" : "outline"}
                  className="justify-start"
                  onClick={() => handleThemeChange("dark")}
                >
                  <Moon className="h-5 w-5 mr-2" />
                  Dark
                  {preferences.theme === "dark" && <Check className="h-4 w-4 ml-auto" />}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <EyeOff className="h-5 w-5 mr-2" />
                Visual Accommodations
              </CardTitle>
              <CardDescription>
                Adjust the display for better visibility.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="high-contrast" className="text-base">High Contrast Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Increase contrast for better readability
                  </p>
                </div>
                <Switch
                  id="high-contrast"
                  checked={preferences.accessibility.highContrast}
                  onCheckedChange={(checked) => handleAccessibilityChange("highContrast", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="large-text" className="text-base">Large Text</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable larger text for easier reading
                  </p>
                </div>
                <Switch
                  id="large-text"
                  checked={preferences.accessibility.largeText}
                  onCheckedChange={(checked) => handleAccessibilityChange("largeText", checked)}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="font-size">Text Size Adjustment</Label>
                  <span className="text-sm text-muted-foreground">{fontSize}%</span>
                </div>
                <Slider
                  id="font-size"
                  min={75}
                  max={150}
                  step={5}
                  value={[fontSize]}
                  onValueChange={(value) => setFontSize(value[0])}
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>A</span>
                  <span className="text-lg">A</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BellOff className="h-5 w-5 mr-2" />
                Notification Settings
              </CardTitle>
              <CardDescription>
                Adjust notification settings for a better experience.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="audio-notifications" className="text-base">Audio Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Play sounds for important notifications
                  </p>
                </div>
                <Switch
                  id="audio-notifications"
                  checked={false}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="reduce-animations" className="text-base">Reduce Animations</Label>
                  <p className="text-sm text-muted-foreground">
                    Minimize motion for those sensitive to movement
                  </p>
                </div>
                <Switch
                  id="reduce-animations"
                  checked={false}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Type className="h-5 w-5 mr-2" />
                Dyslexia Support
              </CardTitle>
              <CardDescription>
                Features to help with reading difficulties.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="dyslexia-font" className="text-base">Use Dyslexia-Friendly Font</Label>
                  <p className="text-sm text-muted-foreground">
                    Switch to a font that's easier to read for people with dyslexia
                  </p>
                </div>
                <Switch
                  id="dyslexia-font"
                  checked={false}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="reading-guide">Reading Guide</Label>
                <Select defaultValue="off">
                  <SelectTrigger id="reading-guide">
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="off">Off</SelectItem>
                    <SelectItem value="line">Line Guide</SelectItem>
                    <SelectItem value="ruler">Reading Ruler</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  Tools to help focus on one line of text at a time
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Button
        variant="outline"
        className="mt-6"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save All Settings"}
      </Button>
    </div>
  );
}