"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Calendar, MapPin, Users, Trophy, Lightbulb, Target, Clock, Award, Presentation, Zap, Eye } from "lucide-react"
import { RegistrationForm } from "@/components/registration-form"
import { CountdownTimer } from "@/components/countdown-timer"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-background to-purple-50">
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-purple-600/10 animate-pulse"></div>
        <div
          className={`container mx-auto text-center relative z-10 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Sai Vidya Institute Of Technology</h2>
            <div className="inline-block bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 px-3 py-1.5 rounded-full border border-violet-200">
              <span className="font-medium text-sm">IN ASSOCIATION WITH NAANDI</span>
            </div>
          </div>

          <Badge className="mb-6 bg-violet-100 text-violet-700 border-violet-200 animate-bounce">
            <Calendar className="w-4 h-4 mr-2" />
            October 15th, 2025 • 8 Hours
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
            Code<span className="gradient-text">Sprint</span> 2025
            <br />
            <span className="text-3xl sm:text-4xl lg:text-5xl text-muted-foreground">Innovation Unleashed</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 text-pretty">
            8 hours of intense coding, creativity, and collaboration. Build groundbreaking solutions with fellow
            innovators at our college's premier hackathon event.
          </p>

          <CountdownTimer />

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => document.querySelector("#register")?.scrollIntoView({ behavior: "smooth" })}
              size="lg"
              className="text-lg px-8 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 animate-pulse-glow"
            >
              Register Now
            </Button>
            <Button
              onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-transparent hover:bg-violet-50 transition-all duration-300 hover:scale-105"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-in-left">
              <CardContent className="pt-6">
                <MapPin className="w-8 h-8 text-violet-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Event Venue</h3>
                <p className="text-sm text-muted-foreground">SVIT Campus</p>
              </CardContent>
            </Card>

            <Card
              className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-in-left"
              style={{ animationDelay: "0.2s" }}
            >
              <CardContent className="pt-6">
                <Trophy className="w-8 h-8 text-violet-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Amazing Prizes</h3>
                <p className="text-sm text-muted-foreground">
                  Win cash prizes up to ₹3,000, internship
                  <br />
                  opportunities at NAANDI and recognition
                  <br />
                  certificates
                </p>
              </CardContent>
            </Card>

            <Card
              className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-in-left"
              style={{ animationDelay: "0.4s" }}
            >
              <CardContent className="pt-6">
                <Users className="w-8 h-8 text-violet-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Expert Mentors</h3>
                <p className="text-sm text-muted-foreground">
                  Get guidance from industry professionals and
                  <br />
                  experienced entrepreneurs throughout the event
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-violet-50/50 to-purple-50/50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Why Join CodeSprint 2025?</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
            Experience the thrill of innovation, learn from industry experts, and compete for amazing prizes in just 8
            hours.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-violet-600" />
                </div>
                <h3 className="font-semibold mb-2">Real Challenges</h3>
                <p className="text-sm text-muted-foreground">
                  Solve real-world problems with themes in AI, sustainability, fintech, and social impact.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Expert Mentors</h3>
                <p className="text-sm text-muted-foreground">
                  Get guidance from industry professionals and experienced entrepreneurs throughout the event.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-6 h-6 text-violet-600" />
                </div>
                <h3 className="font-semibold mb-2">Amazing Prizes</h3>
                <p className="text-sm text-muted-foreground">
                  Win cash prizes up to ₹3,000, internship opportunities at NAANDI and recognition certificates.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Innovation Hub</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with like-minded innovators and build solutions that can make a real difference.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-card rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Event Organizers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "KP SUMANTH", role: "Lead Coordinator" },
                { name: "PRANAV SP", role: "Lead Coordinator" },
                { name: "MITHUN M", role: "Operations Coordinator" },
                { name: "NAGARJUNA TR", role: "Digital Head" },
              ].map((organizer, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <CardContent className="pt-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-violet-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-violet-600" />
                    </div>
                    <h4 className="font-semibold text-lg">{organizer.name}</h4>
                    <p className="text-sm text-muted-foreground">{organizer.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Event Schedule</h2>
          <p className="text-lg text-muted-foreground mb-12">8 hours packed with coding, workshops, and networking</p>

          <div className="max-w-2xl mx-auto space-y-6">
            {[
              {
                time: "9:00 AM - 10:00 AM",
                title: "Opening & Team Formation",
                description: "Registration, Welcome Ceremony, Problem Statements",
                icon: Users,
                color: "violet",
              },
              {
                time: "10:00 AM - 4:00 PM",
                title: "Coding Sprint",
                description: "Intensive development, mentorship, workshops",
                icon: Clock,
                color: "purple",
              },
              {
                time: "4:00 PM - 5:00 PM",
                title: "Presentations & Awards",
                description: "Final pitches, judging, closing ceremony",
                icon: Presentation,
                color: "violet",
              },
            ].map((event, index) => (
              <Card key={index} className="text-left hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`w-12 h-12 bg-${event.color}-100 rounded-full flex items-center justify-center flex-shrink-0`}
                    >
                      <event.icon className={`w-6 h-6 text-${event.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h3 className="font-semibold text-lg">{event.title}</h3>
                        <Badge variant="outline" className="w-fit">
                          {event.time}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section id="prizes" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-violet-50/50 to-purple-50/50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Prizes & Rewards</h2>
          <p className="text-lg text-muted-foreground mb-12">Compete for amazing prizes and recognition</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="relative hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="font-bold text-xl mb-2">1st Place</h3>
                <div className="text-3xl font-bold text-violet-600 mb-2">₹3,000</div>
                <p className="text-sm text-muted-foreground">Cash prize + Internship opportunities at NAANDI</p>
              </CardContent>
            </Card>

            <Card className="relative hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-gray-600" />
                </div>
                <h3 className="font-bold text-xl mb-2">2nd Place</h3>
                <div className="text-3xl font-bold text-violet-600 mb-2">₹2,000</div>
                <p className="text-sm text-muted-foreground">Cash prize + Certificate of Excellence</p>
              </CardContent>
            </Card>

            <Card className="relative hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="font-bold text-xl mb-2">3rd Place</h3>
                <div className="text-3xl font-bold text-violet-600 mb-2">₹1,000</div>
                <p className="text-sm text-muted-foreground">Cash prize + Certificate</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 bg-card rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4 gradient-text">What's Included</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                <span>WiFi facility</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                <span>Snacks</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                <span>Access to all workshops and mentorship</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                <span>Networking opportunities</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                <span>Chance to win amazing prizes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Judging Criteria Section */}
      <section id="judging" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Judging Criteria</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Your projects will be evaluated based on these key factors
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="font-bold text-lg mb-3">Innovation & Creativity</h3>
                <p className="text-sm text-muted-foreground">
                  How unique and original is the idea? Does it bring a fresh perspective to solving problems?
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-3">Technical Implementation</h3>
                <p className="text-sm text-muted-foreground">
                  Quality of the code and technical challenge. How well is the solution architected and executed?
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-3">Design & UX</h3>
                <p className="text-sm text-muted-foreground">
                  Is the final product user-friendly and well-designed? Does it provide an intuitive experience?
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Presentation className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-3">Presentation</h3>
                <p className="text-sm text-muted-foreground">
                  How well the team presents their project. Clear communication and compelling demonstration.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="register" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 gradient-text">Register for CodeSprint 2025</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Join us for an unforgettable experience of innovation, collaboration, and competition.
            </p>
            <div className="text-2xl font-bold text-violet-600">Registration Fee: ₹400</div>
          </div>

          <RegistrationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-violet-50/30 to-purple-50/30">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 CodeSprint. All rights reserved.</p>
          <div className="mt-4 space-x-4">
            <span>Contact Info:</span>
            <span>kpsumanth27@gmail.com</span>
            <span>+91 8660923391</span>
            <span>+91 9739628700</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
