import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MapPin, 
  Calendar, 
  HelpCircle,
  FileText,
  BarChart3,
  Clock,
  Users
} from "lucide-react";

export interface Post {
  id: string;
  type: "event" | "lost-found" | "poll" | "qa" | "notes" | "general";
  author: {
    name: string;
    course: string;
    year: string;
    avatar?: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  
  // Type-specific fields
  location?: string;
  eventDate?: string;
  rsvpCount?: number;
  pollOptions?: { option: string; votes: number; percentage: number }[];
  subject?: string;
  isAnonymous?: boolean;
  itemImage?: string;
}

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
}

const typeIcons = {
  event: Calendar,
  "lost-found": MapPin,
  poll: BarChart3,
  qa: HelpCircle,
  notes: FileText,
  general: MessageCircle,
};

const typeColors = {
  event: "bg-accent text-accent-foreground",
  "lost-found": "bg-destructive text-destructive-foreground",
  poll: "bg-campus-purple text-white",
  qa: "bg-success text-success-foreground",
  notes: "bg-primary text-primary-foreground",
  general: "bg-muted text-muted-foreground",
};

export function PostCard({ post, onLike, onComment, onShare }: PostCardProps) {
  const [showPollResults, setShowPollResults] = useState(false);
  const TypeIcon = typeIcons[post.type];

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleVote = (optionIndex: number) => {
    setShowPollResults(true);
    // In a real app, submit vote to backend
  };

  return (
    <Card className="bg-gradient-card border-0 shadow-card hover:shadow-floating transition-all duration-300 hover:scale-[1.02] animate-scale-in">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {!post.isAnonymous ? (
              <Avatar className="w-10 h-10">
                <AvatarImage src={post.author.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                  {post.author.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            ) : (
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-muted-foreground" />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h4 className="font-medium text-sm truncate">
                  {post.isAnonymous ? "Anonymous" : post.author.name}
                </h4>
                <Badge variant="secondary" className={`text-xs ${typeColors[post.type]}`}>
                  <TypeIcon className="w-3 h-3 mr-1" />
                  {post.type === "lost-found" ? "Lost & Found" : 
                   post.type === "qa" ? "Q&A" : 
                   post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                </Badge>
              </div>
              {!post.isAnonymous && (
                <p className="text-xs text-muted-foreground">
                  {post.author.course} • {post.author.year}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{getTimeAgo(post.timestamp)}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Subject for notes */}
        {post.subject && (
          <Badge variant="outline" className="font-normal">
            {post.subject}
          </Badge>
        )}

        {/* Main content */}
        <p className="text-sm leading-relaxed">{post.content}</p>

        {/* Item image for lost & found */}
        {post.itemImage && (
          <div className="relative overflow-hidden rounded-lg">
            <img 
              src={post.itemImage} 
              alt="Lost item"
              className="w-full h-48 object-cover"
            />
          </div>
        )}

        {/* Location for events or lost items */}
        {post.location && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{post.location}</span>
          </div>
        )}

        {/* Event date and RSVP */}
        {post.type === "event" && post.eventDate && (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{post.eventDate}</span>
            </div>
            {post.rsvpCount && (
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{post.rsvpCount} going</span>
              </div>
            )}
          </div>
        )}

        {/* Poll options */}
        {post.type === "poll" && post.pollOptions && (
          <div className="space-y-2">
            {post.pollOptions.map((option, index) => (
              <div key={index} className="space-y-1">
                {!showPollResults ? (
                  <Button
                    variant="outline"
                    className="w-full justify-start h-auto p-3 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
                    onClick={() => handleVote(index)}
                  >
                    {option.option}
                  </Button>
                ) : (
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{option.option}</span>
                      <span className="font-medium">{option.percentage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out animate-shimmer"
                        style={{ 
                          width: `${option.percentage}%`,
                          background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--campus-purple)), hsl(var(--primary)))",
                          backgroundSize: "200% 100%"
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
            {showPollResults && (
              <p className="text-xs text-muted-foreground text-center mt-2">
                Total votes: {post.pollOptions.reduce((sum, opt) => sum + opt.votes, 0)}
              </p>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className={`text-xs space-x-1 transition-all duration-300 hover:scale-110 ${post.isLiked ? 'text-red-500 animate-bounce-in' : 'text-muted-foreground'}`}
              onClick={() => onLike(post.id)}
            >
              <Heart className={`w-4 h-4 transition-all duration-300 ${post.isLiked ? 'fill-current scale-110' : ''}`} />
              <span className="transition-all duration-300">{post.likes}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="text-xs space-x-1 text-muted-foreground"
              onClick={() => onComment(post.id)}
            >
              <MessageCircle className="w-4 h-4" />
              <span>{post.comments}</span>
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-muted-foreground"
            onClick={() => onShare(post.id)}
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}