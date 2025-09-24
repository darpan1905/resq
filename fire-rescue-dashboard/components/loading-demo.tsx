"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FireLoader, FireLoaderWithText, FireLoaderFullScreen } from "@/components/fire-loader"

export function LoadingDemo() {
  const [showFullScreen, setShowFullScreen] = useState(false)

  const handleFullScreenDemo = () => {
    setShowFullScreen(true)
    setTimeout(() => setShowFullScreen(false), 3000)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Fire Loader Components</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Fire Loader Sizes */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Fire Loader Sizes</h3>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <FireLoader size="sm" />
                <span className="text-xs text-muted-foreground">Small</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <FireLoader size="md" />
                <span className="text-xs text-muted-foreground">Medium</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <FireLoader size="lg" />
                <span className="text-xs text-muted-foreground">Large</span>
              </div>
            </div>
          </div>

          {/* Fire Loader with Text */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Fire Loader with Text</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <FireLoaderWithText 
                size="sm" 
                text="Loading data..." 
                className="p-4 border rounded-lg"
              />
              <FireLoaderWithText 
                size="md" 
                text="Processing request..." 
                className="p-4 border rounded-lg"
              />
              <FireLoaderWithText 
                size="lg" 
                text="Initializing systems..." 
                className="p-4 border rounded-lg"
              />
            </div>
          </div>

          {/* Interactive Demo */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Interactive Demo</h3>
            <div className="flex flex-wrap gap-4">
              <Button onClick={handleFullScreenDemo} className="gap-2">
                <FireLoader size="sm" />
                Show Full Screen Loader
              </Button>
              <Button variant="outline" className="gap-2">
                <FireLoader size="sm" />
                Button with Loader
              </Button>
            </div>
          </div>

          {/* Usage Examples */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Usage Examples</h3>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <FireLoader size="sm" />
                  <span>System status indicator</span>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <span>Emergency response loading...</span>
                  <FireLoader size="md" />
                </div>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <FireLoaderWithText 
                  size="lg" 
                  text="Emergency systems initializing..." 
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Full Screen Loader Demo */}
      {showFullScreen && (
        <FireLoaderFullScreen text="Emergency Systems Loading..." />
      )}
    </div>
  )
}
