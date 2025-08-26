// src/app/about/page.js
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FaReact, 
  FaCode, 
  FaFigma,
  FaGithub,
  FaLinkedin
} from "react-icons/fa";
import Me from "../../Images/me.webp";

export default function About() {
  return (
    <main className="min-h-screen p-10 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl md:text-4xl">
              About Me
            </CardTitle>
            <CardDescription className="text-base mt-2">
              Get to know more about who I am and what I do
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3 flex justify-center">
                <img 
                  src={Me.src} 
                  alt="Purva Fatima" 
                  className="w-60 h-60 object-cover rounded-2xl shadow-lg border-4 border-pink-500/20"
                />
              </div>
              <div className="md:w-2/3 space-y-4">
                <h2 className="text-2xl font-bold">Who am I?</h2>
                <p className="text-foreground/90 text-base md:text-lg leading-relaxed">
                  I&apos;m a frontend developer with a strong passion for building visually appealing and 
                  user-friendly digital experiences. My love for design pushes me to go beyond 
                  functionality and create products that are both intuitive and engaging.
                </p>
                <p className="text-foreground/90 text-base md:text-lg leading-relaxed">
                  Whether it&apos;s crafting clean interfaces with <span className="font-semibold">React & Next.js</span> 
                  or prototyping ideas in <span className="font-semibold">Figma</span>, I enjoy turning concepts 
                  into smooth, interactive realities.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center">My Skills</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col items-center p-4 bg-pink-100/10 rounded-lg border border-pink-500/20">
                  <FaReact className="text-4xl text-blue-500 mb-2" />
                  <span className="font-medium">React</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-blue-100/10 rounded-lg border border-blue-500/20">
                  <FaCode className="text-4xl text-green-500 mb-2" />
                  <span className="font-medium">Frontend</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-purple-100/10 rounded-lg border border-purple-500/20">
                  <FaFigma className="text-4xl text-pink-500 mb-2" />
                  <span className="font-medium">Figma</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-100/10 rounded-lg border border-gray-500/20">
                  <FaGithub className="text-4xl text-gray-500 mb-2" />
                  <span className="font-medium">GitHub</span>
                </div>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Let&apos;s Connect</h2>
              <p className="text-foreground/90">
                I&apos;m always open to discussing new opportunities, creative projects, or just having a chat.
              </p>
              <div className="flex justify-center gap-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors duration-300"
                >
                  <FaGithub className="text-xl" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition-colors duration-300"
                >
                  <FaLinkedin className="text-xl" />
                </a>
              </div>
            </div>
            
            <div className="text-center pt-4">
              <a
                href="/PurvaFatima_CV .pdf"
                className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg shadow-md hover:bg-pink-700 transition-colors duration-300"
              >
                Download My Resume
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}