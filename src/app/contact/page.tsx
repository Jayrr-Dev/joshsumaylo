"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Contact page with form and contact information
 * @fileoverview Dedicated contact page with interactive form and multiple contact methods
 * @returns {JSX.Element} The contact page component
 */
export default function ContactPage() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle contact form submission
   */
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("Contact form submitted:", contactForm);
      setContactForm({ name: "", email: "", subject: "", message: "" });
      alert("Thank you for your message! I'll get back to you soon.");
    } catch (error) {
      alert("There was an error sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Update contact form fields
   */
  const updateContactForm = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "hello@joshuasumaylo.com",
      description: "Send me an email anytime",
      action: () => window.open("mailto:hello@joshuasumaylo.com")
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "linkedin.com/in/joshuasumaylo",
      description: "Connect with me professionally",
      action: () => window.open("https://linkedin.com/in/joshuasumaylo", "_blank")
    },
    {
      icon: "🐙",
      title: "GitHub",
      value: "github.com/joshuasumaylo",
      description: "Check out my code",
      action: () => window.open("https://github.com/joshuasumaylo", "_blank")
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+1 (780) 123-4567",
      description: "Call me during business hours",
      action: () => window.open("tel:+17801234567")
    }
  ];

  const quickTopics = [
    "Internship Opportunity",
    "Project Collaboration",
    "Study Group/Academic",
    "Engineering Competition",
    "General Question",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            Let's
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Connect
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Interested in collaboration, internship opportunities, or just want to chat about engineering? Let's connect!
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Send Message</CardTitle>
                  <CardDescription className="text-lg">
                    Fill out the form below and I'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-base font-semibold">Name *</Label>
                        <Input
                          id="name"
                          value={contactForm.name}
                          onChange={(e) => updateContactForm("name", e.target.value)}
                          placeholder="Your full name"
                          required
                          className="mt-2 h-12"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-base font-semibold">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => updateContactForm("email", e.target.value)}
                          placeholder="your.email@example.com"
                          required
                          className="mt-2 h-12"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="subject" className="text-base font-semibold">Subject *</Label>
                      <Input
                        id="subject"
                        value={contactForm.subject}
                        onChange={(e) => updateContactForm("subject", e.target.value)}
                        placeholder="What's this about?"
                        required
                        className="mt-2 h-12"
                      />
                    </div>

                    {/* Quick Topics */}
                    <div>
                      <Label className="text-base font-semibold mb-3 block">Quick Topics</Label>
                      <div className="flex flex-wrap gap-2">
                        {quickTopics.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => updateContactForm("subject", topic)}
                            className="px-3 py-2 text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-base font-semibold">Message *</Label>
                      <textarea
                        id="message"
                        value={contactForm.message}
                        onChange={(e) => updateContactForm("message", e.target.value)}
                        placeholder="Tell me about your project, collaboration ideas, or opportunities..."
                        required
                        rows={6}
                        className="w-full mt-2 px-3 py-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border border-input bg-background rounded-sm resize-none"
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-12 text-lg font-semibold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-6">
                  Get in Touch
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                  Whether you have a specific project in mind, want to discuss potential 
                  collaboration, or just want to say hello, I'm always excited to connect 
                  with fellow developers, entrepreneurs, and creative minds.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactMethods.map((method, index) => (
                  <Card 
                    key={index} 
                    className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    onClick={method.action}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="text-3xl mr-4">{method.icon}</span>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                            {method.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {method.description}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                        {method.value}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Response Time */}
              <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">⚡</span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Quick Response Time
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    I typically respond to emails within 24 hours during weekdays. 
                    For urgent matters, feel free to mention it in your message.
                  </p>
                </CardContent>
              </Card>

              {/* Availability */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🌍</span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Availability
                    </h3>
                  </div>
                  <div className="space-y-2 text-slate-600 dark:text-slate-400">
                    <p><strong>Location:</strong> Edmonton, Alberta, Canada</p>
                    <p><strong>Timezone:</strong> Mountain Time (MT)</p>
                    <p><strong>Status:</strong> <span className="text-green-600 dark:text-green-400">Open to new projects</span></p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  What's your typical project timeline?
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Project timelines vary based on scope and complexity. Small projects 
                  typically take 2-4 weeks, while larger applications can take 2-6 months. 
                  I'll provide a detailed timeline during our initial consultation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  Do you work with startups?
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Absolutely! I love working with startups and entrepreneurs. 
                  I understand the unique challenges and budget constraints, and 
                  can offer flexible arrangements to help bring your vision to life.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  What technologies do you specialize in?
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  I specialize in modern web technologies including React, Next.js, 
                  Node.js, TypeScript, and cloud platforms. I'm always learning 
                  new technologies to stay current with industry trends.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  Do you provide ongoing support?
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Yes! I offer maintenance and support services for all projects. 
                  This includes bug fixes, security updates, and feature enhancements 
                  to keep your application running smoothly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
} 