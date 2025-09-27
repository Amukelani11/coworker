"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function BrandSetup() {
  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    website: "",
    socialMedia: {
      facebook: "",
      instagram: "",
      twitter: "",
      linkedin: "",
      tiktok: "",
    },
    description: "",
    targetAudience: "",
    brandValues: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSocialMediaChange = (platform: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      socialMedia: {
        ...prev.socialMedia,
        [platform]: value
      }
    }));
  };

  const handleSubmit = () => {
    // TODO: Connect to AI API to generate brand profile
    console.log("Generating brand profile...", formData);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Brand Setup</h1>
        <p className="text-muted-foreground">
          Tell us about your business and we'll generate your unique brand profile with colors, voice, and style guidelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Essential details about your business</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Business Name</label>
              <Input
                placeholder="Your Business Name"
                value={formData.businessName}
                onChange={(e) => handleInputChange("businessName", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Business Type</label>
              <Input
                placeholder="e.g., Restaurant, Salon, Retail Store"
                value={formData.businessType}
                onChange={(e) => handleInputChange("businessType", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Website (Optional)</label>
              <Input
                placeholder="https://yourwebsite.com"
                value={formData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Business Description</label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Describe your business, products, and what makes you unique..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Social Media */}
        <Card>
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
            <CardDescription>Connect your social media accounts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Facebook</label>
              <Input
                placeholder="@yourbusiness"
                value={formData.socialMedia.facebook}
                onChange={(e) => handleSocialMediaChange("facebook", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Instagram</label>
              <Input
                placeholder="@yourbusiness"
                value={formData.socialMedia.instagram}
                onChange={(e) => handleSocialMediaChange("instagram", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Twitter/X</label>
              <Input
                placeholder="@yourbusiness"
                value={formData.socialMedia.twitter}
                onChange={(e) => handleSocialMediaChange("twitter", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">LinkedIn</label>
              <Input
                placeholder="Your Business Page"
                value={formData.socialMedia.linkedin}
                onChange={(e) => handleSocialMediaChange("linkedin", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">TikTok</label>
              <Input
                placeholder="@yourbusiness"
                value={formData.socialMedia.tiktok}
                onChange={(e) => handleSocialMediaChange("tiktok", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Brand Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Brand Preferences</CardTitle>
            <CardDescription>Help us understand your brand personality</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Target Audience</label>
              <Input
                placeholder="e.g., Young professionals, families, millennials"
                value={formData.targetAudience}
                onChange={(e) => handleInputChange("targetAudience", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Brand Values</label>
              <Input
                placeholder="e.g., Quality, Innovation, Community, Sustainability"
                value={formData.brandValues}
                onChange={(e) => handleInputChange("brandValues", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* File Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Brand Assets</CardTitle>
            <CardDescription>Upload your logo and brand materials</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Logo</label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">Upload logo</span>
                      <input type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Brand Guidelines (Optional)</label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">Upload brand guidelines</span>
                      <input type="file" className="sr-only" accept=".pdf,.doc,.docx" />
                    </label>
                    <p className="mt-1 text-xs text-gray-500">PDF, DOC up to 10MB</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Generated Brand Profile Preview */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Generated Brand Profile</CardTitle>
          <CardDescription>AI-generated brand colors, voice, and style guidelines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Color Palette */}
            <div>
              <h4 className="font-medium mb-3">Color Palette</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600"></div>
                  <span className="text-sm">Primary Blue</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-green-500"></div>
                  <span className="text-sm">Accent Green</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gray-800"></div>
                  <span className="text-sm">Neutral Dark</span>
                </div>
              </div>
            </div>

            {/* Brand Voice */}
            <div>
              <h4 className="font-medium mb-3">Brand Voice</h4>
              <div className="space-y-2">
                <Badge variant="secondary">Professional</Badge>
                <Badge variant="secondary">Friendly</Badge>
                <Badge variant="secondary">Innovative</Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                "We're passionate about delivering exceptional quality with a personal touch..."
              </p>
            </div>

            {/* Style Guidelines */}
            <div>
              <h4 className="font-medium mb-3">Style Guidelines</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Use clean, modern typography</li>
                <li>• Minimalist design approach</li>
                <li>• Focus on product imagery</li>
                <li>• Consistent brand messaging</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4 mt-6">
        <Button variant="outline">Save Draft</Button>
        <Button onClick={handleSubmit}>Generate Brand Profile</Button>
      </div>
    </div>
  );
}


