// src/app/projects/page.js
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Smartphone, Palette } from "lucide-react"

export default function Projects() {
  return (
    <main className="min-h-screen p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Hijab Match AI Project Card */}
        <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Smartphone className="h-6 w-6 text-pink-500" />
              HijabMatch AI
            </CardTitle>
            <CardDescription className="text-base">
              AI-powered hijab color recommendation mobile application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground/90">
              HijabMatch AI is a mobile application that detects a user&apos;s skin tone using
              AI/ML models and suggests the most suitable hijab colors based on color theory.
              The app is built with Flutter and Python backend, integrates Firebase, and
              provides personalized hijab styling recommendations.
            </p>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-2 pt-4">
            <div className="flex items-center gap-1 bg-pink-100/20 text-pink-600 dark:text-pink-300 px-3 py-1 rounded-full text-sm">
              <Code className="h-4 w-4" />
              <span>Flutter</span>
            </div>
            <div className="flex items-center gap-1 bg-blue-100/20 text-blue-600 dark:text-blue-300 px-3 py-1 rounded-full text-sm">
              <Code className="h-4 w-4" />
              <span>Python</span>
            </div>
            <div className="flex items-center gap-1 bg-purple-100/20 text-purple-600 dark:text-purple-300 px-3 py-1 rounded-full text-sm">
              <Palette className="h-4 w-4" />
              <span>AI/ML</span>
            </div>
          </CardFooter>
        </Card>
        
        {/* Placeholder for future projects */}
        <Card className="shadow-xl flex items-center justify-center border-dashed border-2 border-border/50 hover:border-pink-500/50 transition-colors duration-300">
          <CardContent className="text-center p-8">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-semibold mb-2">More Projects Coming Soon</h3>
            <p className="text-muted-foreground">
              I&apos;m constantly working on new and exciting projects. Check back soon!
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}