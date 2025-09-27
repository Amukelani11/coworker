"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Campaigns() {
  const campaigns = [
    {
      id: 1,
      name: "Summer Sale 2024",
      status: "active",
      platform: "Multi-platform",
      budget: "R2,500",
      reach: "12,450",
      engagement: "8.2%",
      startDate: "2024-01-15",
      endDate: "2024-02-15",
    },
    {
      id: 2,
      name: "Brand Awareness Push",
      status: "completed",
      platform: "Facebook & Instagram",
      budget: "R1,800",
      reach: "8,920",
      engagement: "6.5%",
      startDate: "2024-01-01",
      endDate: "2024-01-30",
    },
    {
      id: 3,
      name: "Product Launch Series",
      status: "draft",
      platform: "Instagram & TikTok",
      budget: "R3,200",
      reach: "0",
      engagement: "0%",
      startDate: "2024-02-20",
      endDate: "2024-03-20",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "completed":
        return "secondary";
      case "draft":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Campaigns</h1>
          <p className="text-muted-foreground">Manage your marketing campaigns and track performance.</p>
        </div>
        <Button>
          <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Campaign
        </Button>
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <Card key={campaign.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{campaign.name}</CardTitle>
                  <CardDescription>{campaign.platform}</CardDescription>
                </div>
                <Badge variant={getStatusColor(campaign.status) as any}>
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Budget:</span>
                  <span className="font-medium">{campaign.budget}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Reach:</span>
                  <span className="font-medium">{campaign.reach.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Engagement:</span>
                  <span className="font-medium">{campaign.engagement}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{campaign.startDate} - {campaign.endDate}</span>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Campaign Performance Overview */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Campaign Performance Overview</CardTitle>
          <CardDescription>Key metrics across all campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">R7,500</div>
              <p className="text-sm text-muted-foreground">Total Spent</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">21,370</div>
              <p className="text-sm text-muted-foreground">Total Reach</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">7.4%</div>
              <p className="text-sm text-muted-foreground">Avg Engagement</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">2.8x</div>
              <p className="text-sm text-muted-foreground">ROI</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates on your campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Summer Sale Campaign reached 10k impressions</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
              <Badge variant="secondary">Milestone</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Brand Awareness Push completed successfully</p>
                <p className="text-sm text-muted-foreground">1 day ago</p>
              </div>
              <Badge variant="outline">Completed</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">New Product Launch Series draft created</p>
                <p className="text-sm text-muted-foreground">3 days ago</p>
              </div>
              <Badge variant="outline">Draft</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


