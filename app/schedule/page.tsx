import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, Clock, Users, Code2, Trophy } from "lucide-react"

export default function SchedulePage() {
  const scheduleItems = [
    {
      time: "9:00 AM - 10:00 AM",
      title: "Opening & Team Formation",
      description: "Registration, Welcome Ceremony, Problem Statements",
      icon: Users,
      color: "bg-primary/10 text-primary",
    },
    {
      time: "10:00 AM - 4:00 PM",
      title: "Coding Sprint",
      description: "Intensive development, mentorship, workshops",
      icon: Code2,
      color: "bg-secondary/10 text-secondary",
    },
    {
      time: "4:00 PM - 5:00 PM",
      title: "Presentations & Awards",
      description: "Final pitches, judging, closing ceremony",
      icon: Trophy,
      color: "bg-primary/10 text-primary",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Calendar className="w-4 h-4 mr-2" />
            October 15th, 2025
          </Badge>
          <h1 className="text-4xl font-bold mb-4">Event Schedule</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            8 hours packed with coding, workshops, and networking
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {scheduleItems.map((item, index) => (
              <Card key={index} className="relative">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.color}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h3 className="text-xl font-semibold">{item.title}</h3>
                        <Badge variant="outline" className="w-fit">
                          <Clock className="w-3 h-3 mr-1" />
                          {item.time}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
                {index < scheduleItems.length - 1 && (
                  <div className="absolute left-10 bottom-0 w-0.5 h-6 bg-border transform translate-y-full"></div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Detailed Timeline */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Detailed Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-3 text-primary">Morning Session</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>9:00 AM</span>
                    <span>Registration & Check-in</span>
                  </div>
                  <div className="flex justify-between">
                    <span>9:30 AM</span>
                    <span>Welcome Ceremony</span>
                  </div>
                  <div className="flex justify-between">
                    <span>10:00 AM</span>
                    <span>Problem Statements</span>
                  </div>
                  <div className="flex justify-between">
                    <span>10:30 AM</span>
                    <span>Team Formation</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-3 text-secondary">Afternoon Session</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>11:00 AM</span>
                    <span>Coding Begins</span>
                  </div>
                  <div className="flex justify-between">
                    <span>12:30 PM</span>
                    <span>Lunch Break</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1:30 PM</span>
                    <span>Mentorship Sessions</span>
                  </div>
                  <div className="flex justify-between">
                    <span>3:00 PM</span>
                    <span>Final Sprint</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-3 text-primary">Evening Session</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>4:00 PM</span>
                    <span>Presentations Begin</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4:30 PM</span>
                    <span>Judging Process</span>
                  </div>
                  <div className="flex justify-between">
                    <span>5:00 PM</span>
                    <span>Awards Ceremony</span>
                  </div>
                  <div className="flex justify-between">
                    <span>5:30 PM</span>
                    <span>Networking & Wrap-up</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/register">Register Now - ₹500</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
