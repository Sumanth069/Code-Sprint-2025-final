"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, User, Code2, Trophy, QrCode, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    academicYear: "",
    teamName: "",
    teamSize: "",
    previousExperience: "",
    areasOfInterest: "",
  })
  const { toast } = useToast()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      // Handle final submission
      toast({
        title: "Registration Submitted!",
        description: "Please complete the payment to confirm your registration.",
      })
      setStep(3)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: "Phone number copied to clipboard",
    })
  }

  if (step === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <Navigation />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                <Trophy className="w-4 h-4 mr-2" />
                Registration Complete
              </Badge>
              <h1 className="text-3xl font-bold mb-4">Payment Instructions</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Registration Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Registration Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Name:</span>
                      <span className="font-medium">{formData.fullName || "KP SUMANTH"}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Email:</span>
                      <span className="font-medium">{formData.email || "kpsumanth27@gmail.com"}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Phone:</span>
                      <span className="font-medium">{formData.phone || "+917022827592"}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>College:</span>
                      <span className="font-medium">{formData.college || "SVIT"}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Registration Fee</span>
                      <span>₹500</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>₹500</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Event Details
                    </h4>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>Date:</span>
                        <span>October 15th, 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span>8 Hours (9:00 AM - 5:00 PM)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Venue:</span>
                        <span>SVIT Campus</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Instructions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <QrCode className="w-5 h-5 mr-2" />
                    Payment Instructions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-6">
                    Complete your payment using the QR code below and send us the screenshot
                  </p>

                  {/* QR Code Placeholder */}
                  <div className="bg-muted/30 rounded-lg p-8 text-center mb-6">
                    <div className="w-32 h-32 bg-primary/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-primary" />
                    </div>
                    <p className="font-medium">Scan to Pay ₹500</p>
                    <p className="text-sm text-muted-foreground">Use any UPI app to scan and pay</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Payment Steps:</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          1
                        </div>
                        <span>Scan the QR code</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          2
                        </div>
                        <span>Use any UPI app like GPay, PhonePe, or Paytm</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          3
                        </div>
                        <span>Take a screenshot</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          4
                        </div>
                        <span>Capture the payment confirmation screen</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          5
                        </div>
                        <span>Send screenshot</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          6
                        </div>
                        <span>WhatsApp the screenshot to the numbers below</span>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <h4 className="font-medium">Send Payment Screenshot to:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm">+91 8050223391</span>
                        <Button size="sm" variant="outline" onClick={() => copyToClipboard("+91 8050223391")}>
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm">+91 7022827592</span>
                        <Button size="sm" variant="outline" onClick={() => copyToClipboard("+91 7022827592")}>
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <strong>Important:</strong> Pay in this QR code and send us the screenshot of the payment to the
                      numbers provided. Then we will send you a confirmation ID for the entry at the event. Our team
                      will verify your payment manually and confirm your registration within 24 hours.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Calendar className="w-4 h-4 mr-2" />
              Registration Form
            </Badge>
            <h1 className="text-3xl font-bold mb-4">{step === 1 ? "Register for CodeSprint 2025" : "Almost There!"}</h1>
            <p className="text-muted-foreground">
              {step === 1
                ? "Fill out the form below to register for the hackathon"
                : "Review your information and proceed to payment"}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {step === 1 ? (
                  <>
                    <User className="w-5 h-5 mr-2" />
                    Personal Information
                  </>
                ) : (
                  <>
                    <Code2 className="w-5 h-5 mr-2" />
                    Review & Payment
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input
                          id="fullName"
                          placeholder="Enter your full name"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange("fullName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          placeholder="+91 9876543210"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="college">College/Organization *</Label>
                        <Input
                          id="college"
                          placeholder="Example: University Name"
                          value={formData.college}
                          onChange={(e) => handleInputChange("college", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="academicYear">Academic Year *</Label>
                        <Select onValueChange={(value) => handleInputChange("academicYear", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1st-year">1st Year</SelectItem>
                            <SelectItem value="2nd-year">2nd Year</SelectItem>
                            <SelectItem value="3rd-year">3rd Year</SelectItem>
                            <SelectItem value="4th-year">4th Year</SelectItem>
                            <SelectItem value="graduate">Graduate</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="teamSize">Team Size</Label>
                        <Select onValueChange={(value) => handleInputChange("teamSize", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select team size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Solo (1 member)</SelectItem>
                            <SelectItem value="2">2 members</SelectItem>
                            <SelectItem value="3">3 members</SelectItem>
                            <SelectItem value="4">4 members</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="teamName">Team Name (Optional)</Label>
                      <Input
                        id="teamName"
                        placeholder="Enter your team name"
                        value={formData.teamName}
                        onChange={(e) => handleInputChange("teamName", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="previousExperience">Previous Hackathon Experience</Label>
                      <Textarea
                        id="previousExperience"
                        placeholder="Tell us about your previous hackathon experience..."
                        value={formData.previousExperience}
                        onChange={(e) => handleInputChange("previousExperience", e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="areasOfInterest">Areas of Interest</Label>
                      <Textarea
                        id="areasOfInterest"
                        placeholder="What areas are you most interested in? (AI, Web Development, Mobile Apps, etc.)"
                        value={formData.areasOfInterest}
                        onChange={(e) => handleInputChange("areasOfInterest", e.target.value)}
                        rows={3}
                      />
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h3 className="font-semibold mb-4">Registration Summary</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Name:</span>
                          <p className="font-medium">{formData.fullName}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Email:</span>
                          <p className="font-medium">{formData.email}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Phone:</span>
                          <p className="font-medium">{formData.phone}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">College:</span>
                          <p className="font-medium">{formData.college}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/5 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Registration Fee:</span>
                        <span className="text-2xl font-bold text-primary">₹500</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-4">
                  {step === 2 && (
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                      Back
                    </Button>
                  )}
                  <Button type="submit" className="flex-1">
                    {step === 1 ? "Continue to Payment" : "Proceed to Payment"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
