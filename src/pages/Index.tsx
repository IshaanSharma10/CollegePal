import { useState } from "react";
import { LoginScreen } from "@/components/auth/LoginScreen";
import { HomeFeed } from "@/components/feed/HomeFeed";
import { CreatePostModal } from "@/components/modals/CreatePostModal";
import { ProfilePage } from "@/components/profile/ProfilePage";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";

type AppScreen = "login" | "feed" | "profile";

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("login");
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  const handleLogin = () => {
    setCurrentScreen("feed");
  };

  const handleCreatePost = (post: any) => {
    // In a real app, this would save to backend
    console.log("Creating post:", post);
  };

  if (currentScreen === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (currentScreen === "profile") {
    return <ProfilePage onBack={() => setCurrentScreen("feed")} />;
  }

  return (
    <>
      {/* Quick Profile Access */}
      <div className="fixed top-4 right-4 z-30">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentScreen("profile")}
          className="rounded-full p-2"
        >
          <Avatar className="w-8 h-8">
            <AvatarImage src="" />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              AS
            </AvatarFallback>
          </Avatar>
        </Button>
      </div>

      <HomeFeed onCreatePost={() => setIsCreatePostOpen(true)} />
      
      <CreatePostModal
        open={isCreatePostOpen}
        onOpenChange={setIsCreatePostOpen}
        onCreatePost={handleCreatePost}
      />
    </>
  );
};

export default Index;
