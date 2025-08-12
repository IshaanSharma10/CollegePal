import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PostCard, Post } from "./PostCard";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { FeedSkeleton } from "@/components/ui/loading-skeleton";
import { 
  Search, 
  Bell, 
  Plus, 
  Filter,
  Calendar,
  MapPin,
  HelpCircle,
  FileText,
  BarChart3
} from "lucide-react";

interface HomeFeedProps {
  onCreatePost: () => void;
}

// Mock data
const mockPosts: Post[] = [
  {
    id: "1",
    type: "event",
    author: {
      name: "Sarah Chen",
      course: "Computer Science",
      year: "Junior",
      avatar: ""
    },
    content: "Join us for the annual Tech Fair! Showcase your projects, meet industry professionals, and win amazing prizes. Food and drinks provided!",
    timestamp: "2024-01-15T10:30:00Z",
    likes: 24,
    comments: 8,
    isLiked: false,
    location: "Student Center Hall A",
    eventDate: "March 15, 2024 at 2:00 PM",
    rsvpCount: 67
  },
  {
    id: "2",
    type: "lost-found",
    author: {
      name: "Mike Johnson",
      course: "Engineering",
      year: "Sophomore"
    },
    content: "Lost my black North Face backpack in the library yesterday evening. Has my laptop and textbooks inside. Please contact if found!",
    timestamp: "2024-01-15T08:15:00Z",
    likes: 12,
    comments: 3,
    isLiked: true,
    location: "Main Library, 2nd floor"
  },
  {
    id: "3",
    type: "poll",
    author: {
      name: "Emily Rodriguez",
      course: "Business",
      year: "Senior"
    },
    content: "What's the best study spot on campus? Help fellow students find their perfect study environment!",
    timestamp: "2024-01-15T06:45:00Z",
    likes: 31,
    comments: 15,
    isLiked: false,
    pollOptions: [
      { option: "Main Library", votes: 45, percentage: 38 },
      { option: "Coffee House", votes: 32, percentage: 27 },
      { option: "Student Center", votes: 25, percentage: 21 },
      { option: "Outdoor Courtyard", votes: 16, percentage: 14 }
    ]
  },
  {
    id: "4",
    type: "qa",
    author: {
      name: "Anonymous",
      course: "",
      year: ""
    },
    content: "Can someone explain the difference between abstract classes and interfaces in Java? I'm confused about when to use each one.",
    timestamp: "2024-01-14T22:30:00Z",
    likes: 18,
    comments: 12,
    isLiked: false,
    isAnonymous: true,
    subject: "Computer Science"
  },
  {
    id: "5",
    type: "notes",
    author: {
      name: "Alex Kim",
      course: "Mathematics",
      year: "Junior"
    },
    content: "Sharing my comprehensive calculus notes from last semester. Includes all important formulas and practice problems. Hope this helps!",
    timestamp: "2024-01-14T16:20:00Z",
    likes: 28,
    comments: 6,
    isLiked: false,
    subject: "Calculus II"
  }
];

const tabIcons = {
  all: Filter,
  events: Calendar,
  "lost-found": MapPin,
  qa: HelpCircle,
  notes: FileText,
  polls: BarChart3
};

export function HomeFeed({ onCreatePost }: HomeFeedProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState(mockPosts);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const handleComment = (postId: string) => {
    // Navigate to post detail or open comment modal
    console.log("Comment on post:", postId);
  };

  const handleShare = (postId: string) => {
    // Share post functionality
    console.log("Share post:", postId);
  };

  const filteredPosts = posts.filter(post => {
    const matchesTab = activeTab === "all" || 
      (activeTab === "lost-found" && post.type === "lost-found") ||
      (activeTab === "events" && post.type === "event") ||
      (activeTab === "qa" && post.type === "qa") ||
      (activeTab === "notes" && post.type === "notes") ||
      (activeTab === "polls" && post.type === "poll");
    
    const matchesSearch = searchQuery === "" || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container max-w-2xl px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">Campus Connect</h1>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full"></span>
              </Button>
            </div>
          </div>
          
          {/* Search */}
          <div className="mt-3 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts, events, or students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-muted/50"
            />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container max-w-2xl px-4 pb-24">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="w-full bg-muted/50 p-1 h-auto">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-1 w-full">
              {Object.entries(tabIcons).map(([key, Icon]) => (
                <TabsTrigger 
                  key={key} 
                  value={key}
                  className="flex flex-col items-center space-y-1 px-2 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs capitalize">
                    {key === "lost-found" ? "Lost" : key}
                  </span>
                </TabsTrigger>
              ))}
            </div>
          </TabsList>

          <div className="mt-6 space-y-4">
            {isLoading ? (
              <FeedSkeleton count={5} />
            ) : (
              Object.keys(tabIcons).map(tab => (
                <TabsContent key={tab} value={tab} className="mt-0">
                  {filteredPosts.length > 0 ? (
                    <div className="space-y-4">
                      {filteredPosts.map((post, index) => (
                        <div 
                          key={post.id}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <PostCard
                            post={post}
                            onLike={handleLike}
                            onComment={handleComment}
                            onShare={handleShare}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 animate-fade-in">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-in">
                        {(() => {
                          const Icon = tabIcons[tab as keyof typeof tabIcons];
                          return <Icon className="w-8 h-8 text-muted-foreground" />;
                        })()}
                      </div>
                      <h3 className="font-medium text-lg mb-2">No posts yet</h3>
                      <p className="text-muted-foreground text-sm">
                        Be the first to share something with your campus community!
                      </p>
                    </div>
                  )}
                </TabsContent>
              ))
            )}
          </div>
        </Tabs>
      </main>

      {/* Floating Action Button */}
      <FloatingActionButton 
        onClick={onCreatePost}
        className="animate-float hover:animate-pulse-glow transition-all duration-300 hover:scale-110"
      >
        <Plus className="w-6 h-6" />
      </FloatingActionButton>
    </div>
  );
}