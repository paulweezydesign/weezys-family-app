import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Save, X, Plus } from "lucide-react";
import { getBlogPost } from "../api/blog";
import { useToast } from "@/hooks/useToast";

export function BlogEditor() {
  const { postId } = useParams<{ postId: string }>();
  const [loading, setLoading] = useState(!!postId);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tags: [] as string[]
  });
  const [newTag, setNewTag] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (postId) {
      loadBlogPost();
    }
  }, [postId]);

  const loadBlogPost = async () => {
    try {
      setLoading(true);
      const response = await getBlogPost(postId || "");
      setFormData({
        title: response.post.title,
        content: response.post.content,
        tags: response.post.tags
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error loading blog post",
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

  const handleAddTag = () => {
    if (!newTag.trim() || formData.tags.includes(newTag.trim())) return;
    setFormData({ ...formData, tags: [...formData.tags, newTag.trim()] });
    setNewTag("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Title and content are required."
      });
      return;
    }

    try {
      setSaving(true);

      // Mock saving post
      setTimeout(() => {
        toast({
          title: "Post saved",
          description: postId ? "Your post has been updated." : "Your post has been created."
        });
        navigate("/blog");
      }, 1000);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error saving post",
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
          <Button variant="ghost" size="icon" onClick={() => navigate("/blog")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold ml-2">
            {postId ? "Edit Blog Post" : "Create Blog Post"}
          </h1>
        </div>
        <Button
          onClick={handleSave}
          disabled={saving || !formData.title.trim() || !formData.content.trim()}
        >
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Saving..." : "Save Post"}
        </Button>
      </div>

      {loading ? (
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-full" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-8 w-full" />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter post title"
                className="text-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                name="content"
                onChange={handleInputChange}
                placeholder="Write your post content here..."
                className="min-h-[300px]"
                value={formData.content}
              />
            </div>

            <div className="space-y-4">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center gap-1">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="rounded-full hover:bg-muted p-1"
                    >
                      <X className="h-3 w-3" />
                      <span className="sr-only">Remove</span>
                    </button>
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddTag}
                  disabled={!newTag.trim()}
                >
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground">
                Use HTML tags for formatting. For example, use &lt;p&gt; for paragraphs, &lt;h2&gt; for headings, &lt;ul&gt; and &lt;li&gt; for lists, etc.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}