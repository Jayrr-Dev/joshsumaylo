"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Home page serving as landing page for the portfolio
 * @fileoverview Modern landing page with hero section and navigation to other pages
 * @returns {JSX.Element} The home page component
 */
export default function HomePage() {
  const features = [
    {
      icon: "💻",
      title: "Software Development",
      description: "Learning modern web technologies including React, TypeScript, and building full-stack applications."
    },
    {
      icon: "⚡",
      title: "Embedded Systems",
      description: "Working with microcontrollers, Arduino, and C/C++ programming for hardware-software integration."
    },
    {
      icon: "🔧",
      title: "Engineering Projects",
      description: "Applying electrical engineering principles to solve real-world problems through innovative design."
    },
    {
      icon: "📚",
      title: "Continuous Learning",
      description: "Actively expanding knowledge in both electrical engineering fundamentals and emerging technologies."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">

        {/* Hero Section */}
        <section className="relative px-6 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-slate-100 mb-6 leading-tight">
                Hello, I'm 
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}Joshua
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
                3rd Year Electrical Engineering Student at University of Alberta, passionate about 
                software development, embedded systems, and building innovative tech solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/projects">
                  <Button size="lg" className="text-lg px-8 py-4">
                    View My Work
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                    Get In Touch
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-20 bg-white dark:bg-slate-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center">
              What I Do
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center">
              Explore My Portfolio
            </h2>
            
            {/* Pyramid Layout: 2 on top, 3 on bottom */}
            <div className="space-y-8">
              {/* Top Row - 2 Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Link href="/about" className="group">
                  <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <CardContent className="p-8">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">👨‍💻</div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        About Me
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        Learn about my background, education, and passion for technology.
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/projects" className="group">
                  <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <CardContent className="p-8">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🚀</div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        Projects
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        View my featured projects and development work.
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </div>

              {/* Bottom Row - 3 Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Link href="/experience" className="group">
                  <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <CardContent className="p-8">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💼</div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        Experience
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        Explore my professional journey and career milestones.
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/skills" className="group">
                  <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <CardContent className="p-8">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🛠️</div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        Skills
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        Discover my technical skills and proficiency levels.
                      </p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/contact" className="group">
                  <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <CardContent className="p-8">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📧</div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        Contact
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        Get in touch for collaboration opportunities.
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-slate-600 dark:text-slate-400">
              © 2024 Joshua Sumaylo. Built with Next.js and Tailwind CSS.
            </p>
          </div>
        </footer>
      </div>
    );
  }
