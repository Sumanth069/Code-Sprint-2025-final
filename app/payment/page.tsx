"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { Badge } from "@/components/ui/badge"
import { QrCode, Phone, ArrowLeft, CheckCircle } from "lucide-react"

export default function PaymentPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const registrationId = searchParams.get("id")
  const [registration, setRegistration] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isCompleting, setIsCompleting] = useState(false)

  useEffect(() => {
    if (registrationId) {
      fetchRegistration()
    }
  }, [registrationId])

  const fetchRegistration = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("registrations").select("*").eq("id", registrationId).single()

      if (error) throw error
      setRegistration(data)
    } catch (error) {
      console.error("[v0] Error fetching registration:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCompleteRegistration = async () => {
    if (!registrationId) return

    setIsCompleting(true)
    try {
      const supabase = createClient()

      const { error } = await supabase
        .from("registrations")
        .update({
          payment_status: "completed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", registrationId)

      if (error) throw error

      alert(
        "Registration completed successfully! Please send your payment screenshot to the provided WhatsApp numbers. You will receive confirmation within 24 hours.",
      )

      // Redirect to home page
      router.push("/")
    } catch (error: any) {
      console.error("[v0] Error completing registration:", error)
      alert("Error completing registration: " + error.message)
    } finally {
      setIsCompleting(false)
    }
  }

  const handleGoBack = () => {
    router.push("/#register")
  }

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!registration) {
    return <div className="min-h-screen flex items-center justify-center">Registration not found</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-background to-purple-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-6">
          <Button onClick={handleGoBack} variant="outline" className="flex items-center gap-2 bg-transparent">
            <ArrowLeft className="w-4 h-4" />
            Previous Page
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Registration Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge variant="outline">Registration Summary</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{registration.full_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{registration.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">{registration.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">College:</span>
                  <span className="font-medium">{registration.college}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Registration Fee</span>
                  <span>₹400</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-violet-600">
                  <span>Total</span>
                  <span>₹400</span>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <h4 className="font-semibold">Event Details</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>📅 Date: October 15th, 2025</div>
                  <div>⏰ Duration: 8 Hours (9:00 AM - 5:00 PM)</div>
                  <div>📍 Venue: SVIT Campus</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Instructions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge variant="outline">Payment Instructions</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="bg-muted p-8 rounded-lg mb-4">
                  <QrCode className="w-32 h-32 mx-auto text-violet-600" />
                </div>
                <p className="font-semibold">Scan to Pay ₹400</p>
                <p className="text-sm text-muted-foreground">Use any UPI app to scan and pay</p>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Payment Steps:</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-medium">Scan the QR code</p>
                      <p className="text-sm text-muted-foreground">Use any UPI app like GPay, PhonePe, or Paytm</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-medium">Take a screenshot</p>
                      <p className="text-sm text-muted-foreground">Capture the payment confirmation screen</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-medium">Send screenshot to WhatsApp</p>
                      <p className="text-sm text-muted-foreground">Send the payment screenshot to the numbers below</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-3">Send Payment Screenshot to:</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <Phone className="w-4 h-4" />
                    <span>+91 8660923391</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <Phone className="w-4 h-4" />
                    <span>+91 9739628700</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCompleteRegistration}
                disabled={isCompleting}
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {isCompleting ? "Completing..." : "Complete Registration"}
              </Button>

              <div className="text-sm text-muted-foreground bg-muted/50 p-4 rounded">
                <p className="font-medium mb-2">Important:</p>
                <p>
                  Pay via this QR code and send us the screenshot of the payment to the numbers provided. Then we will
                  send you a confirmation ID for the entry at the event. Our team will verify your payment manually and
                  confirm your registration within 24 hours.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
