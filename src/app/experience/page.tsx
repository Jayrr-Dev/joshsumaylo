"use client";

import { Card, CardContent } from "@/components/ui/card";

/**
 * Experience page showcasing professional work history
 * @fileoverview Dedicated experience page with timeline layout and detailed work history
 * @returns {JSX.Element} The experience page component
 */
export default function ExperiencePage() {
  const experiences = [
    {
      id: 1,
      title: "Electrical Engineering Student",
      company: "University of Alberta",
      period: "2022 - Present",
      description: "Currently pursuing a Bachelor's degree in Electrical Engineering with focus on digital systems, circuit design, and embedded programming. Maintaining strong academic performance while developing practical skills through coursework and projects.",
      technologies: ["C/C++", "MATLAB", "Verilog", "Arduino", "Circuit Design", "Digital Systems"],
      achievements: [
        "Maintained 3.7 GPA across challenging engineering coursework",
        "Completed advanced projects in digital signal processing and microcontroller programming",
        "Active member of IEEE student branch and engineering design teams"
      ]
    },
    {
      id: 2,
      title: "Engineering Intern",
      company: "Local Tech Company",
      period: "Summer 2024",
      description: "Gained hands-on experience in embedded systems development and hardware-software integration. Worked with senior engineers on IoT projects and learned industry best practices for electrical engineering design.",
      technologies: ["Arduino", "Raspberry Pi", "Python", "C++", "PCB Design", "Sensors"],
      achievements: [
        "Developed IoT sensor monitoring system for industrial applications",
        "Learned PCB design fundamentals and created first custom circuit board",
        "Contributed to firmware development for microcontroller-based devices"
      ]
    },
    {
      id: 3,
      title: "Teaching Assistant",
      company: "University of Alberta ECE Dept.",
      period: "Fall 2023 - Present",
      description: "Assisting students in introductory programming and circuit analysis courses. Helping with lab sessions, grading assignments, and providing one-on-one support to enhance student understanding of fundamental concepts.",
      technologies: ["C Programming", "Circuit Analysis", "Lab Equipment", "MATLAB", "Teaching"],
      achievements: [
        "Supported 50+ students in understanding programming fundamentals",
        "Received excellent feedback from both students and faculty",
        "Developed better communication and leadership skills"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            Professional
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Experience
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            My academic journey and hands-on learning experiences
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>
            
            {experiences.map((experience, index) => (
              <div key={experience.id} className="relative mb-16 last:mb-0">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-slate-900 shadow-lg"></div>
                
                {/* Content */}
                <div className="ml-20">
                  <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                            {experience.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg">
                            {experience.company}
                          </p>
                        </div>
                        <div className="mt-2 md:mt-0">
                          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 rounded-full font-medium">
                            {experience.period}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-lg">
                        {experience.description}
                      </p>
                      
                      {/* Key Achievements */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {experience.achievements.map((achievement, achievementIndex) => (
                            <li key={achievementIndex} className="flex items-start">
                              <span className="text-green-500 mr-3 mt-1">✓</span>
                              <span className="text-slate-600 dark:text-slate-400">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 shadow-xl">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Looking for Opportunities
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              I'm actively seeking internships, co-op positions, and project collaborations to gain more experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                Get In Touch
              </a>
              <a
                href="/projects"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                View My Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 