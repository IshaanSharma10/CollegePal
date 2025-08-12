import { useState } from "react";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Calendar,
  MapPin,
  HelpCircle,
  FileText,
  BarChart3,
  MessageCircle,
  Image,
  Mic,
  X,
  Plus,
  Sparkles
} from "lucide-react";

interface CreatePostModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreatePost: (post: any) => void;
}

const postTypes = [
  { id: "general", label: "General", icon: MessageCircle, description: "Share thoughts or updates" },
  { id: "event", label: "Event", icon: Calendar, description: "Organize campus events" },
  { id: "lost-found", label: "Lost & Found", icon: MapPin, description: "Report lost or found items" },
  { id: "qa", label: "Q&A", icon: HelpCircle, description: "Ask questions anonymously" },
  { id: "notes", label: "Notes", icon: FileText, description: "Share study materials" },
  { id: "poll", label: "Poll", icon: BarChart3, description: "Create polls and surveys" },
];

export function CreatePostModal({ open, onOpenChange, onCreatePost }: CreatePostModalProps) {
  const [activeType, setActiveType] = useState("general");
  const [content, setContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [aiSummary, setAiSummary] = useState(false);
  
  // Event specific
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  
  // Lost & Found specific
  const [itemName, setItemName] = useState("");
  const [lastSeenLocation, setLastSeenLocation] = useState("");
  const [itemType, setItemType] = useState("lost");
  
  // Notes specific
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  
  // Poll specific
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState(["", ""]);

  const resetForm = () => {
    setContent("");
    setEventTitle("");
    setEventDate("");
    setEventLocation("");
    setItemName("");
    setLastSeenLocation("");
    setSubject("");
    setSemester("");
    setPollQuestion("");
    setPollOptions(["", ""]);
    setIsAnonymous(false);
    setAiSummary(false);
  };

  const handleSubmit = () => {
    const basePost = {
      id: Date.now().toString(),
      type: activeType,
      content,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      isLiked: false,
      isAnonymous: activeType === "qa" ? true : isAnonymous,
      author: {
        name: "You",
        course: "Computer Science",
        year: "Junior"
      }
    };

    let specificData = {};
    
    switch (activeType) {
      case "event":
        specificData = {
          content: `${eventTitle}\n\n${content}`,
          eventDate,
          location: eventLocation,
          rsvpCount: 0
        };
        break;
      case "lost-found":
        specificData = {
          content: `${itemType === "lost" ? "Lost" : "Found"}: ${itemName}\n\n${content}`,
          location: lastSeenLocation
        };
        break;
      case "notes":
        specificData = {
          subject,
          content: `${subject} - ${semester}\n\n${content}`
        };
        break;
      case "poll":
        specificData = {
          content: pollQuestion,
          pollOptions: pollOptions
            .filter(opt => opt.trim())
            .map(opt => ({ option: opt, votes: 0, percentage: 0 }))
        };
        break;
    }

    onCreatePost({ ...basePost, ...specificData });
    resetForm();
    onOpenChange(false);
  };

  const addPollOption = () => {
    if (pollOptions.length < 6) {
      setPollOptions([...pollOptions, ""]);
    }
  };

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index));
    }
  };

  const updatePollOption = (index: number, value: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = value;
    setPollOptions(newOptions);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <span>Create Post</span>
          </DialogTitle>
          <DialogDescription>
            Share something with your campus community
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeType} onValueChange={setActiveType}>
          <TabsList className="grid grid-cols-3 lg:grid-cols-6 w-full mb-6">
            {postTypes.map((type) => (
              <TabsTrigger 
                key={type.id} 
                value={type.id}
                className="flex flex-col items-center space-y-1 p-2"
              >
                <type.icon className="w-4 h-4" />
                <span className="text-xs">{type.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {postTypes.map((type) => (
            <TabsContent key={type.id} value={type.id} className="space-y-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <type.icon className="w-4 h-4 text-primary" />
                  <h3 className="font-medium">{type.label}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{type.description}</p>
              </div>

              {/* Type-specific fields */}
              {type.id === "event" && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="event-title">Event Title</Label>
                    <Input
                      id="event-title"
                      placeholder="Annual Tech Fair"
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="event-date">Date & Time</Label>
                      <Input
                        id="event-date"
                        type="datetime-local"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="event-location">Location</Label>
                      <Input
                        id="event-location"
                        placeholder="Student Center Hall A"
                        value={eventLocation}
                        onChange={(e) => setEventLocation(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {type.id === "lost-found" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="item-type">Type</Label>
                      <select
                        id="item-type"
                        value={itemType}
                        onChange={(e) => setItemType(e.target.value)}
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      >
                        <option value="lost">Lost Item</option>
                        <option value="found">Found Item</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="item-name">Item Name</Label>
                      <Input
                        id="item-name"
                        placeholder="Black North Face backpack"
                        value={itemName}
                        onChange={(e) => setItemName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="last-seen">Last Seen Location</Label>
                    <Input
                      id="last-seen"
                      placeholder="Main Library, 2nd floor"
                      value={lastSeenLocation}
                      onChange={(e) => setLastSeenLocation(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {type.id === "notes" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="Calculus II"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="semester">Semester</Label>
                    <Input
                      id="semester"
                      placeholder="Fall 2024"
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {type.id === "poll" && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="poll-question">Poll Question</Label>
                    <Input
                      id="poll-question"
                      placeholder="What's the best study spot on campus?"
                      value={pollQuestion}
                      onChange={(e) => setPollQuestion(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Poll Options</Label>
                    <div className="space-y-2 mt-2">
                      {pollOptions.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Input
                            placeholder={`Option ${index + 1}`}
                            value={option}
                            onChange={(e) => updatePollOption(index, e.target.value)}
                          />
                          {pollOptions.length > 2 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePollOption(index)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      {pollOptions.length < 6 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={addPollOption}
                          className="w-full"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Option
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Main content */}
              <div>
                <Label htmlFor="content">
                  {type.id === "poll" ? "Additional Details (Optional)" : "Content"}
                </Label>
                <Textarea
                  id="content"
                  placeholder={
                    type.id === "event" ? "Describe your event details, requirements, or what to expect..." :
                    type.id === "lost-found" ? "Provide more details about the item..." :
                    type.id === "qa" ? "Ask your question. Remember, this will be posted anonymously." :
                    type.id === "notes" ? "Describe what's included in your notes..." :
                    type.id === "poll" ? "Provide context or additional information..." :
                    "What's on your mind?"
                  }
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                />
              </div>

              {/* Media attachments */}
              <div className="space-y-2">
                <Label>Attachments (Coming Soon)</Label>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" disabled>
                    <Image className="w-4 h-4 mr-2" />
                    Photo
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    <Mic className="w-4 h-4 mr-2" />
                    Voice Note
                  </Button>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-4 pt-4 border-t border-border">
                {type.id !== "qa" && (
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="anonymous">Post Anonymously</Label>
                      <p className="text-sm text-muted-foreground">Hide your identity from other students</p>
                    </div>
                    <Switch
                      id="anonymous"
                      checked={isAnonymous}
                      onCheckedChange={setIsAnonymous}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="ai-summary" className="flex items-center space-x-2">
                      <span>AI Summary</span>
                      <Sparkles className="w-4 h-4 text-accent" />
                    </Label>
                    <p className="text-sm text-muted-foreground">Generate a brief summary for long posts</p>
                  </div>
                  <Switch
                    id="ai-summary"
                    checked={aiSummary}
                    onCheckedChange={setAiSummary}
                  />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex justify-end space-x-2 pt-4 border-t border-border">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-gradient-primary">
            Post to Campus
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}