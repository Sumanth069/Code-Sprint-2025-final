import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Trophy, Medal, Award, Calendar, Mail, Phone, MapPin, Clock } from "lucide-react"

export default function PrizesPage() {
  const prizes = [
    {
      place: "1st Place",
      amount: "₹3,000",
      description: "Cash prize + Internship opportunities at NAANJO",
      icon: Trophy,
      color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    },
    {
      place: "2nd Place",
      amount: "₹2,000",
      description: "Cash prize + Certificate of Excellence",
      icon: Medal,
      color: "bg-gray-500/10 text-gray-600 border-gray-500/20",
    },
    {
      place: "3rd Place",
      amount: "₹1,000",
      description: "Cash prize + Tech swag",
      icon: Award,
      color: "bg-orange-500/10 text-orange-600 border-orange-500/20",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Trophy className="w-4 h-4 mr-2" />
            Compete for Amazing Prizes
          </Badge>
          <h1 className="text-4xl font-bold mb-4">Prizes & Rewards</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Compete for amazing prizes and recognition
          </p>
        </div>

        {/* Prize Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {prizes.map((prize, index) => (
            <Card key={index} className={`text-center border-2 ${prize.color}`}>
              <CardContent className="pt-8 pb-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-current/10 flex items-center justify-center">
                  <prize.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{prize.place}</h3>
                <div className="text-3xl font-bold mb-4">{prize.amount}</div>
                <p className="text-sm text-muted-foreground">{prize.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Event Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* CodeSprint 2025 Info */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2 mb-4">
                <div className="text-2xl">💻</div>
                <h2 className="text-xl font-semibold">CodeSprint 2025</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Join us for 8 hours of innovation, creativity, and collaboration at our college's premier hackathon
                event.
              </p>

              <div className="space-y-4">
                <h3 className="font-semibold">Contact Info</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>kpsumanth27@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>+91 8050223391</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>+91 7022827592</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Dates */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-primary" />
                Important Dates
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Registration Deadline:</span>
                  <Badge variant="outline">October 10</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Event Date:</span>
                  <Badge variant="outline">October 15th</Badge>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Duration: 8 Hours (9:00 AM - 5:00 PM)</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Venue: SVIT Campus</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Benefits */}
        <Card className="mb-12">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-semibold mb-6 text-center">Additional Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Recognition</h3>
                <p className="text-sm text-muted-foreground">Certificates and public recognition for all winners</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-medium mb-2">Networking</h3>
                <p className="text-sm text-muted-foreground">Connect with industry professionals and mentors</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Medal className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Experience</h3>
                <p className="text-sm text-muted-foreground">Hands-on experience with real-world challenges</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-medium mb-2">Portfolio</h3>
                <p className="text-sm text-muted-foreground">Build impressive projects for your portfolio</p>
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
