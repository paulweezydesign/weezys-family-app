import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MessageSquare, Edit, Calendar, User, Tag, Send } from "lucide-react";
import { getBlogPost } from "../api/blog";
import { useToast } from "@/hooks/useToast";

export function BlogPost() {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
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
      setPost(response.post);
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const handleSubmitComment = async () => {
    if (!comment.trim()) return;

    setSubmitting(true);
    // Mock adding a comment
    setTimeout(() => {
      const newComment = {
        _id: Math.random().toString(36).substr(2, 9),
        author: "You",
        content: comment,
        date: new Date().toISOString()
      };
      
      setPost({
        ...post,
        comments: [...post.comments, newComment]
      });
      
      setComment("");
      setSubmitting(false);
      
      toast({
        title: "Comment added",
        description: "Your comment has been added successfully."
      });
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate("/blog")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold ml-2">Blog Post</h1>
      </div>

      {loading ? (
        <Card>
          <CardHeader>
            <div className="space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div>
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32 mt-1" />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-64 w-full" />
          </CardContent>
          <CardFooter>
            <Skeleton className="h-8 w-full" />
          </CardFooter>
        </Card>
      ) : (
        <>
          <Card className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl">{post?.title}</CardTitle>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <Avatar>
                        <AvatarFallback>{getInitials(post?.author)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{post?.author}</div>
                        <div className="text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3 inline mr-1" />
                          {formatDate(post?.date)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {post?.author === "You" && (
                  <Button variant="outline" size="sm" onClick={() => navigate(`/blog/editor/${post._id}`)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <div 
                className="prose prose-stone dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: post?.content }}
              />
              
              <div className="flex flex-wrap gap-2 mt-6">
                {post?.tags.map((tag: string, i: number) => (
                  <Badge key={i} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <MessageSquare className="h-5 w-5 mr-2" />
              Comments ({post?.comments.length})
            </h2>
            
            <Card>
              <CardContent className="pt-6">
                {post?.comments.length === 0 ? (
                  <div className="text-center py-6 text-muted-foreground">
                    No comments yet. Be the first to comment!
                  </div>
                ) : (
                  <div className="space-y-6">
                    {post?.comments.map((comment: any) => (
                      <div key={comment._id} className="flex gap-4">
                        <Avatar>
                          <AvatarFallback>{getInitials(comment.author)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-baseline justify-between">
                            <div className="font-medium">{comment.author}</div>
                            <div className="text-xs text-muted-foreground">
                              {formatDate(comment.date)}
                            </div>
                          </div>
                          <p className="mt-1 text-muted-foreground">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <Separator className="my-6" />
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Add a comment</h3>
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write your comment here..."
                    className="min-h-[100px]"
                  />
                  <div className="flex justify-end">
                    <Button 
                      onClick={handleSubmitComment}
                      disabled={submitting || !comment.trim()}
                    >
                      {submitting ? (
                        "Posting..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Post Comment
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}