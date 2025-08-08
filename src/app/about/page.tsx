"use client";

import { Card } from "@/components/ui/card";

/**
 * About page showcasing personal information and background
 * @fileoverview Dedicated about page with modern design and engaging content layout
 * @returns {JSX.Element} The about page component
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            About
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Me
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Get to know the person behind the code
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
                Hello, I'm Joshua
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                I'm a 3rd year electrical engineering student at the University of Alberta, 
                passionate about the intersection of hardware and software engineering. My studies 
                focus on circuit design, digital systems, and embedded programming.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                My journey in technology began with curiosity about how things work, leading me to 
                explore both the electrical engineering fundamentals and modern software development. 
                I enjoy building projects that combine my engineering knowledge with programming skills.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                When I'm not studying or working on projects, you can find me learning new technologies, 
                participating in engineering competitions, or collaborating with classmates on innovative 
                solutions. I'm always excited to tackle challenging problems and grow my technical skills.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-sm flex items-center justify-center shadow-xl">
                <div className="text-8xl">👨‍💻</div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl font-bold text-blue-600 mb-2">3rd</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Year Student</div>
              <p className="text-slate-600 dark:text-slate-400">Electrical Engineering at UofA</p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl font-bold text-purple-600 mb-2">3.7</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">GPA</div>
              <p className="text-slate-600 dark:text-slate-400">Academic achievement</p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl font-bold text-green-600 mb-2">10+</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Projects Built</div>
              <p className="text-slate-600 dark:text-slate-400">Academic and personal</p>
            </Card>
          </div>

          {/* Values Section */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 shadow-xl">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">
              What Drives Me
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🎓</div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">Academic Excellence</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Committed to understanding complex engineering concepts and applying them effectively
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🔍</div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">Problem Solving</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Approaching challenges methodically and creatively to find innovative solutions
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">Teamwork</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Collaborating effectively on group projects and learning from peers and mentors
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 