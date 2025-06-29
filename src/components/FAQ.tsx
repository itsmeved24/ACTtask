import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQ() {
  return (
    <section id="faqs" className="section-padding bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Get answers to common questions about our services and processes.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="item-1" className="bg-white rounded-2xl px-6 border-0 shadow-sm">
            <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:no-underline py-6">
              What services does ACT provide?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 pb-6">
              ACT specializes in custom software development, eCommerce solutions, and online store setups. We offer
              comprehensive digital solutions ranging from basic website setups to enterprise-level custom applications,
              all tailored to meet your specific business needs.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="bg-white rounded-2xl px-6 border-0 shadow-sm">
            <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:no-underline py-6">
              How long does a typical project take?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 pb-6">
              Project timelines vary based on complexity and requirements. Basic projects typically take 2-4 weeks,
              Standard projects take 6-8 weeks, and Elite projects can take 12-16 weeks or more. We provide detailed
              timelines during our initial consultation and keep you updated throughout the development process.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="bg-white rounded-2xl px-6 border-0 shadow-sm">
            <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:no-underline py-6">
              Do you provide ongoing support and maintenance?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 pb-6">
              Yes! All our plans include support periods (30 days for Basic, 90 days for Standard, and 1 year for
              Elite). We also offer extended maintenance packages to ensure your software stays updated, secure, and
              running smoothly. Our support includes bug fixes, security updates, and technical assistance.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="bg-white rounded-2xl px-6 border-0 shadow-sm">
            <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:no-underline py-6">
              Can you work with existing systems and integrate with third-party services?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 pb-6">
              We have extensive experience integrating with existing systems, databases, and third-party services.
              Whether you need payment gateway integration, CRM connectivity, or API integrations with other platforms,
              our team can seamlessly connect your new solution with your existing infrastructure.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="bg-white rounded-2xl px-6 border-0 shadow-sm">
            <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:no-underline py-6">
              What technologies do you use for development?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 pb-6">
              We use modern, industry-standard technologies including React, Next.js, Node.js, Python, and various
              databases. Our technology stack is chosen based on your specific requirements, scalability needs, and
              long-term goals. We always recommend the best technologies for your particular use case and business
              objectives.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="bg-white rounded-2xl px-6 border-0 shadow-sm">
            <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:no-underline py-6">
              How do you ensure the security of our data and applications?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 pb-6">
              Security is our top priority. We implement industry best practices including secure coding standards, data
              encryption, secure authentication systems, and regular security audits. All our applications are built
              with security in mind from the ground up, and we ensure compliance with relevant data protection
              regulations.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
