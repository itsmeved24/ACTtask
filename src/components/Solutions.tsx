import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Code, ShoppingCart, Zap } from "lucide-react"

export default function Solutions() {
  return (
    <section id="solutions" className="section-padding bg-gray-50">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Solutions</h2>
          <p className="section-description">
            From basic setups to elite-level implementations, we provide comprehensive technology solutions that drive
            your business forward.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="solution-card animate-card">
            <CardHeader className="pb-4">
              <div className="solution-icon">
                <Code className="h-8 w-8 text-gray-700" />
              </div>
              <CardTitle className="solution-title">Custom Software Development</CardTitle>
              <CardDescription className="solution-description">
                Tailored software solutions built to meet your specific business requirements and objectives.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="feature-list">
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Web Applications
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Mobile Apps
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  API Development
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Database Design
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="solution-card animate-card">
            <CardHeader className="pb-4">
              <div className="solution-icon">
                <ShoppingCart className="h-8 w-8 text-gray-700" />
              </div>
              <CardTitle className="solution-title">eCommerce Solutions</CardTitle>
              <CardDescription className="solution-description">
                Complete eCommerce platforms designed to maximize your online sales and customer experience.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="feature-list">
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Online Store Setup
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Payment Integration
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Inventory Management
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Analytics & Reporting
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="solution-card animate-card">
            <CardHeader className="pb-4">
              <div className="solution-icon">
                <Zap className="h-8 w-8 text-gray-700" />
              </div>
              <CardTitle className="solution-title">Online Store Setups</CardTitle>
              <CardDescription className="solution-description">
                From basic to elite level online stores with advanced features and premium support.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="feature-list">
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Basic Store Setup
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Advanced Features
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Elite Customization
                </li>
                <li className="feature-item">
                  <CheckCircle className="feature-check" />
                  Ongoing Support
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
