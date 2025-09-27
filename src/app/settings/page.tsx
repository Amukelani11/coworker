"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Settings() {
  const [settings, setSettings] = useState({
    businessName: "Your Business Name",
    email: "user@example.com",
    notifications: {
      email: true,
      push: false,
      sms: false,
    },
    postingSchedule: {
      frequency: "daily",
      time: "09:00",
      platforms: ["instagram", "facebook"],
    },
    budget: {
      monthly: 2500,
      alertThreshold: 80,
    },
  });

  const handleSettingChange = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and automation settings.</p>
      </div>

      <div className="space-y-6">
        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>Update your basic account details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Business Name</label>
                <Input
                  value={settings.businessName}
                  onChange={(e) => setSettings(prev => ({ ...prev, businessName: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <Input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <Button>Save Changes</Button>
              <Button variant="outline">Change Password</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Choose how you want to receive updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => handleSettingChange("notifications", "email", e.target.checked)}
                className="rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Browser push notifications</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.push}
                onChange={(e) => handleSettingChange("notifications", "push", e.target.checked)}
                className="rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">SMS Notifications</p>
                <p className="text-sm text-muted-foreground">Critical updates via SMS</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.sms}
                onChange={(e) => handleSettingChange("notifications", "sms", e.target.checked)}
                className="rounded"
              />
            </div>
          </CardContent>
        </Card>

        {/* Posting Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Posting Schedule</CardTitle>
            <CardDescription>Configure your automated posting preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Posting Frequency</label>
                <select
                  className="w-full mt-1 rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                  value={settings.postingSchedule.frequency}
                  onChange={(e) => handleSettingChange("postingSchedule", "frequency", e.target.value)}
                >
                  <option value="daily">Daily</option>
                  <option value="3x-week">3x per week</option>
                  <option value="weekly">Weekly</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Preferred Time</label>
                <Input
                  type="time"
                  value={settings.postingSchedule.time}
                  onChange={(e) => handleSettingChange("postingSchedule", "time", e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Active Platforms</label>
              <div className="mt-2 space-y-2">
                {["instagram", "facebook", "twitter", "linkedin", "tiktok"].map((platform) => (
                  <label key={platform} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={settings.postingSchedule.platforms.includes(platform)}
                      onChange={(e) => {
                        const platforms = e.target.checked
                          ? [...settings.postingSchedule.platforms, platform]
                          : settings.postingSchedule.platforms.filter(p => p !== platform);
                        handleSettingChange("postingSchedule", "platforms", platforms);
                      }}
                      className="rounded"
                    />
                    <span className="capitalize">{platform}</span>
                  </label>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Budget Management</CardTitle>
            <CardDescription>Monitor and control your marketing spend</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Monthly Budget (R)</label>
                <Input
                  type="number"
                  value={settings.budget.monthly}
                  onChange={(e) => handleSettingChange("budget", "monthly", parseInt(e.target.value))}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Alert Threshold (%)</label>
                <Input
                  type="number"
                  value={settings.budget.alertThreshold}
                  onChange={(e) => handleSettingChange("budget", "alertThreshold", parseInt(e.target.value))}
                />
              </div>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm">
                <strong>Current Month:</strong> R1,850 spent (74% of budget)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* API Connections */}
        <Card>
          <CardHeader>
            <CardTitle>API Connections</CardTitle>
            <CardDescription>Connect your social media accounts for automated posting</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  F
                </div>
                <div>
                  <p className="font-medium">Facebook</p>
                  <p className="text-sm text-muted-foreground">Connected to Business Page</p>
                </div>
              </div>
              <Badge variant="secondary">Connected</Badge>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  I
                </div>
                <div>
                  <p className="font-medium">Instagram</p>
                  <p className="text-sm text-muted-foreground">Connected to Business Account</p>
                </div>
              </div>
              <Badge variant="secondary">Connected</Badge>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  T
                </div>
                <div>
                  <p className="font-medium">Twitter/X</p>
                  <p className="text-sm text-muted-foreground">Not connected</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Connect</Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          <Button variant="outline">Export Data</Button>
          <Button variant="destructive">Delete Account</Button>
        </div>
      </div>
    </div>
  );
}


