"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

/**
 * Skills page showcasing technical competencies and proficiency levels
 * @fileoverview Dedicated skills page with interactive categories and skill progress visualization
 * @returns {JSX.Element} The skills page component
 */
export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState("programming");

  const skillCategories = {
    programming: {
      title: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "C/C++", level: 78, description: "Systems programming and embedded development" },
        { name: "Python", level: 75, description: "Data analysis, automation, and web development" },
        { name: "JavaScript", level: 70, description: "Web development and interactive applications" },
        { name: "MATLAB", level: 72, description: "Mathematical computing and signal processing" },
        { name: "Java", level: 65, description: "Object-oriented programming fundamentals" },
        { name: "Assembly", level: 58, description: "Low-level microcontroller programming" }
      ]
    },
    embedded: {
      title: "Embedded Systems",
      icon: "⚡",
      skills: [
        { name: "Arduino", level: 80, description: "Microcontroller programming and prototyping" },
        { name: "Raspberry Pi", level: 70, description: "Single-board computer projects and IoT" },
        { name: "Verilog/VHDL", level: 65, description: "Hardware description languages for FPGA" },
        { name: "Circuit Design", level: 68, description: "Analog and digital circuit development" },
        { name: "PCB Design", level: 60, description: "Printed circuit board layout and design" },
        { name: "Sensors & Actuators", level: 75, description: "Interfacing with various hardware components" }
      ]
    },
    engineering: {
      title: "Engineering Tools",
      icon: "🔧",
      skills: [
        { name: "AutoCAD", level: 62, description: "Technical drawing and design" },
        { name: "SolidWorks", level: 58, description: "3D modeling and mechanical design" },
        { name: "LTSpice", level: 70, description: "Circuit simulation and analysis" },
        { name: "Oscilloscope", level: 72, description: "Electronic measurement and debugging" },
        { name: "Multimeter", level: 80, description: "Basic electrical measurements" },
        { name: "Logic Analyzer", level: 65, description: "Digital signal analysis" }
      ]
    },
    software: {
      title: "Development Tools",
      icon: "🛠️",
      skills: [
        { name: "Git/GitHub", level: 75, description: "Version control and collaboration" },
        { name: "VS Code", level: 82, description: "Primary development environment" },
        { name: "Linux/Terminal", level: 68, description: "Command line interface and scripting" },
        { name: "React", level: 60, description: "Modern web application development" },
        { name: "Node.js", level: 55, description: "Server-side JavaScript development" },
        { name: "Database (SQL)", level: 62, description: "Relational database design and queries" }
      ]
    }
  };

  const categories = Object.keys(skillCategories);

  /**
   * Get skill level color based on proficiency percentage
   * @param {number} level - Skill proficiency level (0-100)
   * @returns {string} Tailwind CSS color class
   */
  const getSkillColor = (level: number): string => {
    if (level >= 85) return "bg-green-500";
    if (level >= 70) return "bg-blue-500";
    if (level >= 55) return "bg-yellow-500";
    return "bg-red-500";
  };

  /**
   * Get skill level text based on proficiency percentage
   * @param {number} level - Skill proficiency level (0-100)
   * @returns {string} Skill level description
   */
  const getSkillLevelText = (level: number): string => {
    if (level >= 85) return "Expert";
    if (level >= 70) return "Advanced";
    if (level >= 55) return "Intermediate";
    return "Beginner";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            Technical
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Skills
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </div>

        {/* Category Navigation */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:shadow-md hover:-translate-y-1"
                }`}
              >
                <span className="text-xl">{skillCategories[category as keyof typeof skillCategories].icon}</span>
                {skillCategories[category as keyof typeof skillCategories].title}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="max-w-6xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <span className="text-3xl">
                  {skillCategories[activeCategory as keyof typeof skillCategories].icon}
                </span>
                {skillCategories[activeCategory as keyof typeof skillCategories].title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="bg-slate-50 dark:bg-slate-800 rounded-sm p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {skill.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getSkillColor(skill.level)}`}>
                        {getSkillLevelText(skill.level)}
                      </span>
                    </div>
                    
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                      {skill.description}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all duration-1000 ease-out ${getSkillColor(skill.level)}`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 min-w-[3rem]">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Information */}
        <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8 text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Academic Growth
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                As a student, I'm constantly learning new concepts and applying them through hands-on projects. 
                I actively seek opportunities to expand my knowledge through online courses, engineering competitions, 
                and collaborative projects with classmates.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8 text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Key Coursework
              </h3>
              <div className="text-left space-y-3">
                <div className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-slate-600 dark:text-slate-400">Digital Logic Design - A-</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-slate-600 dark:text-slate-400">Computer Programming - A</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-slate-600 dark:text-slate-400">Circuit Analysis - B+</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 shadow-xl">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Let's Learn and Build Together
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Interested in collaborating on projects or exploring opportunities?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/projects"
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                View My Work
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 