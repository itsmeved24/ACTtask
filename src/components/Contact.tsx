import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-description">
            Ready to transform your business with innovative technology solutions? Contact us today to discuss your
            project requirements and discover how we can help you succeed.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <Card className="contact-form-card">
            <CardHeader>
              <CardTitle className="contact-form-title">Send us a message</CardTitle>
              <CardDescription className="contact-form-description">
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-field">
                    <Label htmlFor="firstName" className="form-label">
                      First Name
                    </Label>
                    <Input id="firstName" placeholder="John" className="form-input" />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="lastName" className="form-label">
                      Last Name
                    </Label>
                    <Input id="lastName" placeholder="Doe" className="form-input" />
                  </div>
                </div>
                <div className="form-field">
                  <Label htmlFor="email" className="form-label">
                    Email
                  </Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="form-input" />
                </div>
                <div className="form-field">
                  <Label htmlFor="company" className="form-label">
                    Company
                  </Label>
                  <Input id="company" placeholder="Your Company Name" className="form-input" />
                </div>
                <div className="form-field">
                  <Label htmlFor="service" className="form-label">
                    Service Interested In
                  </Label>
                  <select className="form-select">
                    <option>Custom Software Development</option>
                    <option>eCommerce Solutions</option>
                    <option>Online Store Setup</option>
                    <option>Consultation</option>
                  </select>
                </div>
                <div className="form-field">
                  <Label htmlFor="message" className="form-label">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project requirements..."
                    rows={4}
                    className="form-textarea"
                  />
                </div>
                <Button type="submit" className="form-submit-button">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="contact-info">
            <div className="contact-section">
              <h3 className="contact-section-title">Contact Information</h3>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">
                    <Mail className="h-6 w-6 text-gray-700" />
                  </div>
                  <div>
                    <p className="contact-item-label">Email</p>
                    <p className="contact-item-value">contact@avyuktcore.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <Phone className="h-6 w-6 text-gray-700" />
                  </div>
                  <div>
                    <p className="contact-item-label">Phone</p>
                    <p className="contact-item-value">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <MapPin className="h-6 w-6 text-gray-700" />
                  </div>
                  <div>
                    <p className="contact-item-label">Address</p>
                    <p className="contact-item-value">123 Tech Street, Innovation City, TC 12345</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-section">
              <h3 className="contact-section-title">Business Hours</h3>
              <div className="business-hours">
                <p className="business-hour">
                  <span className="business-day">Monday - Friday:</span> 9:00 AM - 6:00 PM
                </p>
                <p className="business-hour">
                  <span className="business-day">Saturday:</span> 10:00 AM - 4:00 PM
                </p>
                <p className="business-hour">
                  <span className="business-day">Sunday:</span> Closed
                </p>
              </div>
            </div>

            <div className="contact-section">
              <h3 className="contact-section-title">Why Choose ACT?</h3>
              <ul className="why-choose-list">
                <li className="why-choose-item">
                  <CheckCircle className="feature-check" />
                  Expert team with 10+ years experience
                </li>
                <li className="why-choose-item">
                  <CheckCircle className="feature-check" />
                  100% client satisfaction guarantee
                </li>
                <li className="why-choose-item">
                  <CheckCircle className="feature-check" />
                  Agile development methodology
                </li>
                <li className="why-choose-item">
                  <CheckCircle className="feature-check" />
                  Ongoing support and maintenance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
