import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Monitor, Smartphone, Settings, Users, Target, Lightbulb, Code, Database, Globe, ArrowRight, Check } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-brand-navy">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  <span className="text-foreground">Providing The Best</span>
                  <br />
                  <span className="text-brand-purple">Services</span>
                  <span className="text-foreground"> & </span>
                  <span className="text-brand-blue">IT Solutions</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                  We specialize in delivering innovative technology solutions that drive business growth and educational excellence through cutting-edge development and strategic consulting.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-brand-purple hover:bg-brand-purple/90 text-white">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-muted text-foreground hover:bg-muted/10">
                  Learn More
                </Button>
              </div>
            </div>
            
            {/* Right Content - Hero Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-brand-card to-brand-navy rounded-2xl p-8 shadow-elegant">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-brand-purple/20 rounded-xl p-6 text-center">
                    <Monitor className="w-8 h-8 text-brand-purple mx-auto mb-3" />
                    <p className="text-sm font-medium">Web Development</p>
                  </div>
                  <div className="bg-brand-blue/20 rounded-xl p-6 text-center">
                    <Database className="w-8 h-8 text-brand-blue mx-auto mb-3" />
                    <p className="text-sm font-medium">Backend Systems</p>
                  </div>
                  <div className="bg-brand-accent/20 rounded-xl p-6 text-center">
                    <Globe className="w-8 h-8 text-brand-accent mx-auto mb-3" />
                    <p className="text-sm font-medium">Cloud Solutions</p>
                  </div>
                  <div className="bg-brand-purple/20 rounded-xl p-6 text-center">
                    <Code className="w-8 h-8 text-brand-purple mx-auto mb-3" />
                    <p className="text-sm font-medium">Custom Software</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-purple/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-blue/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Services We</span> <span className="text-brand-purple">Offer</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions designed to accelerate your digital transformation and educational objectives
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-brand-card border-0 p-8 shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardContent className="pt-0">
                <div className="w-16 h-16 bg-brand-purple/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Monitor className="w-8 h-8 text-brand-purple" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Web Development</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Modern, responsive websites and web applications built with the latest technologies and best practices.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-purple mr-2" />
                    <span>React & Next.js Development</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-purple mr-2" />
                    <span>Progressive Web Apps</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-purple mr-2" />
                    <span>E-commerce Solutions</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-brand-card border-0 p-8 shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardContent className="pt-0">
                <div className="w-16 h-16 bg-brand-blue/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Database className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Backend Systems</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Robust server-side solutions and APIs that power your applications with security and scalability.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-blue mr-2" />
                    <span>API Development</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-blue mr-2" />
                    <span>Database Design</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-blue mr-2" />
                    <span>Microservices Architecture</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-brand-card border-0 p-8 shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardContent className="pt-0">
                <div className="w-16 h-16 bg-brand-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Globe className="w-8 h-8 text-brand-accent" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">EdTech Solutions</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Educational technology platforms that enhance learning experiences and institutional efficiency.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-accent mr-2" />
                    <span>Learning Management Systems</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-accent mr-2" />
                    <span>Student Information Systems</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-brand-accent mr-2" />
                    <span>Assessment Platforms</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-brand-navy to-brand-card">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Why Choose</span> <span className="text-brand-purple">MaksVision?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We deliver exceptional results through innovation, expertise, and dedication to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-purple/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-10 h-10 text-brand-purple" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Excellence</h3>
              <p className="text-muted-foreground">Delivering top-quality solutions with attention to every detail</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Lightbulb className="w-10 h-10 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Innovation</h3>
              <p className="text-muted-foreground">Cutting-edge technology and creative problem-solving approaches</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-10 h-10 text-brand-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Partnership</h3>
              <p className="text-muted-foreground">Building lasting relationships through trust and collaboration</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-purple/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Settings className="w-10 h-10 text-brand-purple" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Support</h3>
              <p className="text-muted-foreground">Comprehensive ongoing support and maintenance for your solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-brand-purple to-brand-blue rounded-3xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Transform Your
              <br />
              Digital Future?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
              Let's discuss how MaksVision can help you achieve your goals with innovative technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-brand-purple hover:bg-white/90">
                Get Started Today
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                View Our Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;