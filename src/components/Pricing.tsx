import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-description">
            Select the perfect plan that fits your business needs and budget. All plans include our core features and
            dedicated support.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-end">
          <Card className="pricing-card animate-card">
            <CardHeader className="pricing-header">
              <Badge variant="secondary" className="pricing-badge bg-gray-100 text-gray-700">
                Basic
              </Badge>
              <CardTitle className="pricing-price">$49.99</CardTitle>
              <CardDescription className="pricing-subtitle">
                Perfect for small businesses getting started
              </CardDescription>
            </CardHeader>
            <CardContent className="pricing-content">
              <ul className="pricing-features">
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Basic website setup
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Up to 5 pages
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Mobile responsive design
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Basic SEO optimization
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  30 days support
                </li>
              </ul>
              <Button className="pricing-button">Get Started</Button>
            </CardContent>
          </Card>

          <Card className="pricing-card-featured animate-card">
            <div className="popular-badge">
              <Badge className="bg-gray-900 text-white px-4 py-1">Most Popular</Badge>
            </div>
            <CardHeader className="pricing-header">
              <Badge variant="default" className="pricing-badge bg-gray-900 text-white">
                Standard
              </Badge>
              <CardTitle className="pricing-price">$100</CardTitle>
              <CardDescription className="pricing-subtitle">Ideal for growing businesses</CardDescription>
            </CardHeader>
            <CardContent className="pricing-content">
              <ul className="pricing-features">
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Advanced website/app
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Up to 15 pages/screens
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  eCommerce integration
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Payment gateway setup
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  90 days support
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Analytics integration
                </li>
              </ul>
              <Button className="pricing-button">Get Started</Button>
            </CardContent>
          </Card>

          <Card className="pricing-card animate-card">
            <CardHeader className="pricing-header">
              <Badge variant="secondary" className="pricing-badge bg-gray-100 text-gray-700">
                Elite
              </Badge>
              <CardTitle className="pricing-price">$1,199</CardTitle>
              <CardDescription className="pricing-subtitle">Enterprise-level solutions</CardDescription>
            </CardHeader>
            <CardContent className="pricing-content">
              <ul className="pricing-features">
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Custom enterprise solution
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Unlimited pages/features
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Advanced integrations
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Custom API development
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />1 year premium support
                </li>
                <li className="pricing-feature">
                  <CheckCircle className="feature-check" />
                  Dedicated project manager
                </li>
              </ul>
              <Button className="pricing-button">Contact Sales</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
