import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8 border-0 shadow-lg">
              <CardContent className="pt-0">
                <div className="flex items-center mb-6">
                  <MessageCircle className="w-6 h-6 text-brand-blue mr-3" />
                  <h2 className="text-2xl font-bold">Send us a Message</h2>
                </div>
                
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <Input 
                      placeholder="Enter your full name" 
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <Input 
                      type="email" 
                      placeholder="Enter your email address" 
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea 
                      placeholder="Tell us about your project or requirements..." 
                      className="w-full min-h-[120px]"
                    />
                  </div>
                  
                  <Button className="w-full bg-brand-blue hover:bg-brand-blue/90">
                    📩 Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">📞 Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-slate-600 rounded-lg flex items-center justify-center mr-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-slate-600">maksvisionofficial@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-slate-600 rounded-lg flex items-center justify-center mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-slate-600">+91 9165533691</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-slate-600 rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office</h3>
                    <p className="text-slate-600">Khamgaon, Maharashtra, India</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-semibold mb-4">Connect with Us</h3>
                <div className="flex space-x-4">
                  <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.748.099.12.112.22.085.342-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.754-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </div>
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <Button className="mt-8 bg-green-500 hover:bg-green-600 text-white w-full">
                💬 Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">Common questions about our services</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-gray-800 border-0 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline text-white">
                  <span className="flex items-center">
                    <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 text-white font-semibold text-sm">1</span>
                    What services do you offer?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-4 ml-12">
                  We offer comprehensive web development, mobile app development, UI/UX design, digital marketing, 
                  and custom software solutions to help businesses grow and succeed in the digital world.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-gray-800 border-0 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline text-white">
                  <span className="flex items-center">
                    <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-4 text-white font-semibold text-sm">2</span>
                    How long does a typical project take?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-4 ml-12">
                  Project timelines vary based on complexity and requirements. Small projects typically take 1-2 weeks, 
                  medium projects 2-4 weeks, and larger enterprise solutions can take 6-12 weeks. We provide detailed 
                  timelines during our initial consultation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-gray-800 border-0 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline text-white">
                  <span className="flex items-center">
                    <span className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center mr-4 text-white font-semibold text-sm">3</span>
                    Do you provide ongoing support and maintenance?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-4 ml-12">
                  Yes, we offer comprehensive post-launch support including regular updates, security patches, 
                  bug fixes, and technical assistance. We provide various maintenance packages to suit different needs and budgets.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-gray-800 border-0 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline text-white">
                  <span className="flex items-center">
                    <span className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center mr-4 text-white font-semibold text-sm">4</span>
                    What technologies do you work with?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-4 ml-12">
                  We work with cutting-edge technologies including React, Next.js, Node.js, Python, MongoDB, PostgreSQL, 
                  AWS, Google Cloud, and modern design tools like Figma. We stay updated with the latest industry trends.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-gray-800 border-0 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline text-white">
                  <span className="flex items-center">
                    <span className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center mr-4 text-white font-semibold text-sm">5</span>
                    How do you ensure project quality?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-4 ml-12">
                  We follow strict quality assurance processes including code reviews, automated testing, 
                  performance optimization, and thorough testing across multiple devices and browsers before deployment.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-gray-800 border-0 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline text-white">
                  <span className="flex items-center">
                    <span className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center mr-4 text-white font-semibold text-sm">6</span>
                    Do you provide training and documentation?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-4 ml-12">
                  Absolutely! We provide comprehensive training sessions for your team and detailed documentation 
                  to ensure you can effectively manage and update your digital solutions independently.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-brand-blue to-brand-purple text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Let's discuss how we can help bring your vision to life with innovative technology
            solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-brand-blue hover:bg-white/90">
              📧 Email Us Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              📞 Call Us
            </Button>
            <Button size="lg" className="bg-green-500 hover:bg-green-600 border-green-500">
              💬 WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;