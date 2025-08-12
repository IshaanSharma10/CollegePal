import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Mail, 
  GraduationCap, 
  Calendar,
  Shield,
  Heart,
  MessageCircle,
  FileText,
  Settings,
  Edit,
  ChevronLeft,
  BarChart3,
  Award,
  Target,
  TrendingUp
} from "lucide-react";

interface ProfilePageProps {
  onBack: () => void;
}

export function ProfilePage({ onBack }: ProfilePageProps) {
  const [isPrivate, setIsPrivate] = useState(false);
  const [showEmail, setShowEmail] = useState(true);

  const userStats = {
    postsCreated: 24,
    likesReceived: 156,
    commentsReceived: 73,
    notesShared: 8,
    eventsAttended: 12,
    helpfulAnswers: 15
  };

  const achievements = [
    { name: "First Post", description: "Created your first post", icon: MessageCircle, earned: true },
    { name: "Helpful Student", description: "Received 50+ likes", icon: Heart, earned: true },
    { name: "Knowledge Sharer", description: "Shared 5+ study notes", icon: FileText, earned: true },
    { name: "Community Builder", description: "Organized 3+ events", icon: Target, earned: false },
    { name: "Campus Expert", description: "100+ contributions", icon: Award, earned: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container max-w-2xl px-4 py-3">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">Profile</h1>
            <div className="flex-1" />
            <Button variant="ghost" size="sm">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl px-4 pb-8">
        {/* Profile Header */}
        <Card className="mt-6 bg-gradient-card border-0 shadow-card">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <Avatar className="w-24 h-24 shadow-soft">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-primary text-white text-2xl font-bold">
                    AS
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-white shadow-soft"
                  variant="outline"
                >
                  <Edit className="w-3 h-3" />
                </Button>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Alex Student</h2>
                <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                  <GraduationCap className="w-4 h-4" />
                  <span>Computer Science • Junior</span>
                </div>
                {showEmail && (
                  <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span>alex.student@college.edu</span>
                  </div>
                )}
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Joined September 2022</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Badge variant="secondary" className="bg-campus-purple-light text-campus-purple">
                  <Shield className="w-3 h-3 mr-1" />
                  Verified Student
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <Card className="mt-6 border-0 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <BarChart3 className="w-5 h-5" />
              <span>Activity Stats</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-primary">{userStats.postsCreated}</div>
                <div className="text-sm text-muted-foreground">Posts Created</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-red-500">{userStats.likesReceived}</div>
                <div className="text-sm text-muted-foreground">Likes Received</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-blue-500">{userStats.commentsReceived}</div>
                <div className="text-sm text-muted-foreground">Comments</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-green-500">{userStats.notesShared}</div>
                <div className="text-sm text-muted-foreground">Notes Shared</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-purple-500">{userStats.eventsAttended}</div>
                <div className="text-sm text-muted-foreground">Events Attended</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-orange-500">{userStats.helpfulAnswers}</div>
                <div className="text-sm text-muted-foreground">Helpful Answers</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="mt-6 border-0 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Award className="w-5 h-5" />
              <span>Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${achievement.earned ? 'bg-muted/50' : 'bg-muted/20 opacity-60'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${achievement.earned ? 'bg-gradient-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                    <achievement.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{achievement.name}</h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                  {achievement.earned && (
                    <Badge variant="secondary" className="bg-success text-success-foreground">
                      Earned
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card className="mt-6 border-0 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Shield className="w-5 h-5" />
              <span>Privacy Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="private-profile">Private Profile</Label>
                <p className="text-sm text-muted-foreground">
                  Only show your activity to connections
                </p>
              </div>
              <Switch
                id="private-profile"
                checked={isPrivate}
                onCheckedChange={setIsPrivate}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="show-email">Show Email</Label>
                <p className="text-sm text-muted-foreground">
                  Display your email on your profile
                </p>
              </div>
              <Switch
                id="show-email"
                checked={showEmail}
                onCheckedChange={setShowEmail}
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium">Activity Visibility</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>Posts and comments</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Event attendance</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Study groups joined</span>
                  <Switch />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-6 space-y-3">
          <Button variant="outline" className="w-full justify-start space-x-2">
            <Edit className="w-4 h-4" />
            <span>Edit Profile</span>
          </Button>
          <Button variant="outline" className="w-full justify-start space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>View Activity History</span>
          </Button>
          <Button variant="outline" className="w-full justify-start space-x-2 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
            <span>Sign Out</span>
          </Button>
        </div>
      </main>
    </div>
  );
}