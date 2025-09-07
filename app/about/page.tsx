import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Trophy, Users, Target, Calendar, Clock } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Calendar className="w-4 h-4 mr-2" />
            October 15th, 2025
          </Badge>
          <h1 className="text-4xl font-bold mb-4">Why Join CodeSprint 2025?</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Experience the thrill of innovation, learn from industry experts, and compete for amazing prizes in just 8
            hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Event Venue */}
          <Card className="lg:col-span-2">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold mb-2">Event Venue</h2>
              <h3 className="text-xl text-primary font-medium mb-2">SVIT Campus</h3>
              <p className="text-muted-foreground">Computer Science Building, Main Auditorium</p>
            </CardContent>
          </Card>

          {/* Amazing Prizes */}
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-xl font-semibold mb-4">Amazing Prizes</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Win cash prizes up to ₹3,000, internship opportunities at NAANJO and recognition certificates.
              </p>
            </CardContent>
          </Card>

          {/* Expert Mentors */}
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-4">Expert Mentors</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Get guidance from industry professionals and experienced entrepreneurs throughout the event.
              </p>
            </CardContent>
          </Card>

          {/* Real Challenges */}
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-xl font-semibold mb-4">Real Challenges</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Solve real-world problems with themes in AI, sustainability, fintech, and social impact.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What's Included */}
        <Card className="mb-12">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-semibold mb-6 text-center">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Breakfast, lunch, and snacks</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>CodeSprint 2025 t-shirt and swag bag</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Access to all workshops and mentorship</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Networking opportunities with industry experts</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Chance to win amazing prizes</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Event Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-primary" />
                Important Dates
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Registration Deadline:</span>
                  <span className="font-medium">October 10</span>
                </div>
                <div className="flex justify-between">
                  <span>Event Date:</span>
                  <span className="font-medium">October 15th</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-primary" />
                Event Duration
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-medium">8 Hours (9:00 AM - 5:00 PM)</span>
                </div>
                <div className="flex justify-between">
                  <span>Venue:</span>
                  <span className="font-medium">SVIT Campus</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <Card className="mb-12">
          <CardContent className="pt-6 text-center">
            <h2 className="text-2xl font-semibold mb-6">Contact Info</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-medium">Email</p>
                <p className="text-muted-foreground">kpsumanth27@gmail.com</p>
              </div>
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-muted-foreground">+91 8050223391</p>
              </div>
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-muted-foreground">+91 7022827592</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/register">Register Now - ₹500</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
