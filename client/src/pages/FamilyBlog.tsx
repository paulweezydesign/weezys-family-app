import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  FileText,
  Plus,
  Search,
  MessageSquare,
  Calendar,
  Tag,
  User
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getAllBlogPosts } from "../api/blog";
import { useToast } from "@/hooks/useToast";

export function FamilyBlog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = async () => {
    try {
      setLoading(true);
      const response = await getAllBlogPosts();
      setPosts(response.posts);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error loading blog posts",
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
      month: 'short',
      day: 'numeric'
    });
  };

  const getExcerpt = (content: string) => {
    // Strip HTML tags and get first 150 characters
    const plainText = content.replace(/<[^>]+>/g, '');
    return plainText.length > 150
      ? plainText.substring(0, 150) + '...'
      : plainText;
  };

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const getAllTags = () => {
    const tagsSet = new Set<string>();
    posts.forEach(post => {
      post.tags.forEach((tag: string) => {
        tagsSet.add(tag);
      });
    });
    return Array.from(tagsSet);
  };

  const getAllAuthors = () => {
    const authorsSet = new Set<string>();
    posts.forEach(post => {
      authorsSet.add(post.author);
    });
    return Array.from(authorsSet);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchTerm
      ? post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getExcerpt(post.content).toLowerCase().includes(searchTerm.toLowerCase())
      : true;

    const matchesTag = selectedTag
      ? post.tags.includes(selectedTag)
      : true;

    return matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Family Blog</h1>
          <p className="text-muted-foreground">
            Share updates and stories with your family.
          </p>
        </div>

        <Button onClick={() => navigate("/blog/editor")}>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-3/4 space-y-6">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Posts</TabsTrigger>
              <TabsTrigger value="family">Family</TabsTrigger>
              <TabsTrigger value="personal">Personal</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              {loading ? (
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <Card key={i}>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-8 w-8 rounded-full" />
                          <div>
                            <Skeleton className="h-4 w-40" />
                            <Skeleton className="h-3 w-24 mt-1" />
                          </div>
                        </div>
                        <Skeleton className="h-6 w-64 mt-2" />
                      </CardHeader>
                      <CardContent>
                        <Skeleton className="h-24 w-full" />
                      </CardContent>
                      <CardFooter>
                        <Skeleton className="h-4 w-full" />
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredPosts.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                      <h3 className="mt-4 text-lg font-medium">No posts found</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {searchTerm || selectedTag
                          ? "Try changing your search or filter criteria."
                          : "Create your first blog post to get started."}
                      </p>
                    </div>
                  ) : (
                    filteredPosts.map(post => (
                      <Card
                        key={post._id}
                        className="hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => navigate(`/blog/post/${post._id}`)}
                      >
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{getInitials(post.author)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <span className="font-medium">{post.author}</span>
                              <p className="text-xs text-muted-foreground">{formatDate(post.date)}</p>
                            </div>
                          </div>
                          <CardTitle className="text-xl mt-2">{post.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{getExcerpt(post.content)}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center">
                          <div className="flex gap-2 flex-wrap">
                            {post.tags.map((tag: string, i: number) => (
                              <Badge key={i} variant="secondary" className="cursor-pointer" onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTag(tag === selectedTag ? null : tag);
                              }}>
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            <span className="text-sm">{post.comments.length}</span>
                          </div>
                        </CardFooter>
                      </Card>
                    ))
                  )}
                </div>
              )}
            </TabsContent>

            <TabsContent value="family" className="mt-4">
              {loading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <div className="space-y-6">
                  {filteredPosts
                    .filter(post => post.tags.includes('family'))
                    .map(post => (
                      <Card
                        key={post._id}
                        className="hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => navigate(`/blog/post/${post._id}`)}
                      >
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{getInitials(post.author)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <span className="font-medium">{post.author}</span>
                              <p className="text-xs text-muted-foreground">{formatDate(post.date)}</p>
                            </div>
                          </div>
                          <CardTitle className="text-xl mt-2">{post.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{getExcerpt(post.content)}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center">
                          <div className="flex gap-2 flex-wrap">
                            {post.tags.map((tag: string, i: number) => (
                              <Badge key={i} variant="secondary" className="cursor-pointer" onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTag(tag === selectedTag ? null : tag);
                              }}>
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            <span className="text-sm">{post.comments.length}</span>
                          </div>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="personal" className="mt-4">
              {loading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <div className="space-y-6">
                  {filteredPosts
                    .filter(post => !post.tags.includes('family'))
                    .map(post => (
                      <Card
                        key={post._id}
                        className="hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => navigate(`/blog/post/${post._id}`)}
                      >
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{getInitials(post.author)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <span className="font-medium">{post.author}</span>
                              <p className="text-xs text-muted-foreground">{formatDate(post.date)}</p>
                            </div>
                          </div>
                          <CardTitle className="text-xl mt-2">{post.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{getExcerpt(post.content)}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center">
                          <div className="flex gap-2 flex-wrap">
                            {post.tags.map((tag: string, i: number) => (
                              <Badge key={i} variant="secondary" className="cursor-pointer" onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTag(tag === selectedTag ? null : tag);
                              }}>
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            <span className="text-sm">{post.comments.length}</span>
                          </div>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="w-full md:w-1/4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tags</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-2">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-full" />
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {getAllTags().map((tag, i) => (
                    <Badge
                      key={i}
                      variant={selectedTag === tag ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                    >
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Authors</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-2">
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ) : (
                <div className="space-y-2">
                  {getAllAuthors().map((author, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback>{getInitials(author)}</AvatarFallback>
                      </Avatar>
                      <span>{author}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Posts</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </div>
              ) : (
                <div className="space-y-4">
                  {posts.slice(0, 5).map(post => (
                    <div
                      key={post._id}
                      className="cursor-pointer hover:text-primary"
                      onClick={() => navigate(`/blog/post/${post._id}`)}
                    >
                      <div className="text-sm font-medium">{post.title}</div>
                      <div className="text-xs text-muted-foreground">{formatDate(post.date)}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}