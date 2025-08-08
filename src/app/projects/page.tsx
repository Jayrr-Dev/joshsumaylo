"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/**
 * Projects page showcasing portfolio of completed work
 * @fileoverview Dedicated projects page with filterable project showcase and detailed descriptions
 * @returns {JSX.Element} The projects page component
 */
export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Smart Home IoT System",
      description: "Arduino-based smart home automation system with sensor monitoring, remote control, and mobile app interface for ECE course project.",
      image: "from-blue-400 to-purple-500",
      technologies: ["Arduino", "C++", "ESP32", "React Native", "Firebase", "Sensors"],
      category: "embedded",
      demoUrl: "https://github.com/demo/smart-home",
      githubUrl: "https://github.com/demo/smart-home",
      features: [
        "Remote light and appliance control",
        "Temperature and humidity monitoring",
        "Security system with motion detection",
        "Mobile app for real-time control",
        "Automated scheduling and alerts",
        "Wi-Fi connectivity and cloud data"
      ]
    },
    {
      id: 2,
      title: "Digital Signal Processor",
      description: "FPGA-based signal processing system implementing FIR filters and FFT algorithms for digital signal processing course.",
      image: "from-green-400 to-blue-500",
      technologies: ["Verilog", "FPGA", "Vivado", "MATLAB", "Signal Processing", "Hardware"],
      category: "digital",
      demoUrl: "https://github.com/demo/dsp-fpga",
      githubUrl: "https://github.com/demo/dsp-fpga",
      features: [
        "Real-time signal filtering",
        "FFT algorithm implementation",
        "Hardware-optimized design",
        "MATLAB verification and testing",
        "Custom digital filter design",
        "Performance analysis and optimization"
      ]
    },
    {
      id: 3,
      title: "Motor Control System",
      description: "PID-controlled DC motor system with encoder feedback for control systems lab, achieving precise speed and position control.",
      image: "from-purple-400 to-pink-500",
      technologies: ["Arduino", "C++", "PID Control", "Encoders", "PWM", "Control Theory"],
      category: "control",
      demoUrl: "https://github.com/demo/motor-control",
      githubUrl: "https://github.com/demo/motor-control",
      features: [
        "PID control algorithm implementation",
        "Encoder-based position feedback",
        "Real-time speed and position control",
        "System response analysis",
        "Parameter tuning interface",
        "Data logging and visualization"
      ]
    },
    {
      id: 4,
      title: "Student Grade Tracker",
      description: "Web application for tracking academic progress with GPA calculation, course planning, and study schedule management.",
      image: "from-cyan-400 to-blue-600",
      technologies: ["React", "Node.js", "MongoDB", "Chart.js", "Express", "JWT"],
      category: "web",
      demoUrl: "https://github.com/demo/grade-tracker",
      githubUrl: "https://github.com/demo/grade-tracker",
      features: [
        "Automatic GPA calculation",
        "Course planning and scheduling",
        "Progress tracking with visualizations",
        "Assignment and deadline reminders",
        "Study session time tracking",
        "Academic goal setting and monitoring"
      ]
    },
    {
      id: 5,
      title: "LED Matrix Display",
      description: "8x8 LED matrix display system with Arduino control, featuring scrolling text, animations, and serial communication interface.",
      image: "from-indigo-400 to-purple-600",
      technologies: ["Arduino", "C++", "LED Matrix", "Serial Communication", "Interrupts"],
      category: "embedded",
      demoUrl: "https://github.com/demo/led-matrix",
      githubUrl: "https://github.com/demo/led-matrix",
      features: [
        "Scrolling text display",
        "Custom pattern and animation support",
        "Serial communication interface",
        "Interrupt-driven timing control",
        "Multiple display modes",
        "Real-time message updates"
      ]
    },
    {
      id: 6,
      title: "Circuit Simulator",
      description: "Python-based circuit analysis tool implementing nodal analysis for AC/DC circuits with graphical interface and component library.",
      image: "from-orange-400 to-red-500",
      technologies: ["Python", "NumPy", "Matplotlib", "Tkinter", "Circuit Analysis", "Linear Algebra"],
      category: "software",
      demoUrl: "https://github.com/demo/circuit-sim",
      githubUrl: "https://github.com/demo/circuit-sim",
      features: [
        "Nodal analysis solver",
        "AC and DC circuit support",
        "Graphical circuit builder",
        "Component value calculator",
        "Voltage and current visualization",
        "Educational circuit examples"
      ]
    }
  ];

  const categories = [
    { id: "all", name: "All Projects", icon: "🚀" },
    { id: "embedded", name: "Embedded Systems", icon: "⚡" },
    { id: "digital", name: "Digital Systems", icon: "💻" },
    { id: "control", name: "Control Systems", icon: "🎛️" },
    { id: "web", name: "Web Development", icon: "🌐" },
    { id: "software", name: "Software Tools", icon: "🛠️" }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            Featured
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Projects
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Academic and personal projects showcasing electrical engineering and programming skills
          </p>
        </div>

        {/* Filter Categories */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeFilter === category.id
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:shadow-md hover:-translate-y-1"
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2 overflow-hidden">
                <div className={`h-48 bg-gradient-to-br ${project.image} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="text-white text-6xl opacity-80">
                      {categories.find(cat => cat.id === project.category)?.icon || "🚀"}
                    </div>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                      Key Features
                    </h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                          <span className="text-green-500 mr-2 mt-0.5">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {project.demoUrl && (
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => window.open(project.demoUrl, '_blank')}
                      >
                        Live Demo
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      GitHub
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Stats */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="text-4xl font-bold text-blue-600 mb-2">{projects.length}+</div>
                <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Projects Completed</div>
                <p className="text-slate-600 dark:text-slate-400">From concept to deployment</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="text-4xl font-bold text-purple-600 mb-2">15+</div>
                <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Technologies Used</div>
                <p className="text-slate-600 dark:text-slate-400">Modern tech stack</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
                <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Success Rate</div>
                <p className="text-slate-600 dark:text-slate-400">On-time delivery</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 shadow-xl">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Have a Project in Mind?
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Let's discuss how we can bring your ideas to life with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                Start a Project
              </a>
              <a
                href="/skills"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                View My Skills
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 