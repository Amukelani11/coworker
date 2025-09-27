"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function ContentGenerator() {
  const [prompt, setPrompt] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // TODO: Connect to AI API
    setTimeout(() => {
      setGeneratedContent("🚀 Exciting news! Our summer collection is now live with amazing deals up to 50% off! Perfect for beating the heat in style. Shop now and refresh your wardrobe! #SummerVibes #FashionDeals");
      setIsGenerating(false);
    }, 2000);
  };

  const contentTypes = [
    { id: "post", name: "Social Media Post", icon: "📱" },
    { id: "ad", name: "Advertisement", icon: "📢" },
    { id: "email", name: "Email Newsletter", icon: "📧" },
    { id: "video", name: "Video Script", icon: "🎥" },
  ];

  const platforms = [
    { id: "instagram", name: "Instagram", icon: "📷" },
    { id: "facebook", name: "Facebook", icon: "👥" },
    { id: "twitter", name: "Twitter/X", icon: "🐦" },
    { id: "linkedin", name: "LinkedIn", icon: "💼" },
    { id: "tiktok", name: "TikTok", icon: "🎵" },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Content Generator</h1>
        <p className="text-muted-foreground">
          Create engaging content for your social media, ads, and marketing campaigns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Content Type</CardTitle>
            <CardDescription>Choose what type of content to generate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {contentTypes.map((type) => (
                <Button
                  key={type.id}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <span className="mr-2">{type.icon}</span>
                  {type.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Platform Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Platform</CardTitle>
            <CardDescription>Select your target platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {platforms.map((platform) => (
                <Button
                  key={platform.id}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <span className="mr-2">{platform.icon}</span>
                  {platform.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Content Prompt */}
        <Card>
          <CardHeader>
            <CardTitle>Prompt</CardTitle>
            <CardDescription>Tell us what you want to create</CardDescription>
          </CardHeader>
          <CardContent>
            <textarea
              className="w-full min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="e.g., Create a promotional post about our summer sale with 30% off all items..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <Button
              className="w-full mt-4"
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
            >
              {isGenerating ? "Generating..." : "Generate Content"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Generated Content */}
      {generatedContent && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Generated Content</CardTitle>
            <CardDescription>Your AI-generated marketing content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded-lg mb-4">
              <p className="text-sm">{generatedContent}</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </Button>
              <Button variant="outline" size="sm">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </Button>
              <Button variant="outline" size="sm">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l4-4m-4 4l-4-4m8-8h8m-4-4v8m-12 4h.02" />
                </svg>
                Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Generations */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Generations</CardTitle>
          <CardDescription>Your recently created content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Product Launch Announcement</p>
                <p className="text-sm text-muted-foreground">2 hours ago • Instagram Post</p>
              </div>
              <Badge variant="secondary">Published</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Weekend Special Offer</p>
                <p className="text-sm text-muted-foreground">1 day ago • Facebook Ad</p>
              </div>
              <Badge variant="outline">Draft</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Customer Testimonial</p>
                <p className="text-sm text-muted-foreground">3 days ago • LinkedIn Post</p>
              </div>
              <Badge variant="outline">Scheduled</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


