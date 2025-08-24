
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetFooter } from '@/components/ui/sheet';
import { Menu, LogIn, UserPlus, Sparkles, Rocket, ArrowRight, Star, Brain, Shield, Bot } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import React from 'react';

function Header() {
  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#about', label: 'About Us' },
    { href: '#faq', label: 'FAQ' },
    { href: '#blog', label: 'Blog' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex items-center flex-1 md:flex-initial">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-6 text-sm font-medium">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
              {link.label}
            </Link>
          ))}
        </nav>
        
        <div className="flex items-center justify-end gap-2 flex-1">
            <div className="hidden md:flex items-center space-x-2">
                <Button variant="ghost" asChild><Link href="/login">Login</Link></Button>
                <Button asChild><Link href="/register">Sign Up</Link></Button>
            </div>

            <div className="flex md:hidden items-center space-x-2">
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/login">
                        <LogIn className="h-4 w-4 mr-1" />
                        Login
                    </Link>
                </Button>
                <Button size="sm" asChild>
                    <Link href="/register">
                        <UserPlus className="h-4 w-4 mr-1" />
                        Sign Up
                    </Link>
                </Button>
            </div>

            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm p-0 flex flex-col bg-background">
                  <SheetHeader className="p-4 border-b">
                    <Link href="/">
                      <Logo />
                    </Link>
                  </SheetHeader>
                  <div className="flex-1 overflow-y-auto p-4">
                      <nav className="flex flex-col gap-4">
                          {navLinks.map(link => (
                              <Link key={link.href} href={link.href} className="text-foreground/80 hover:text-foreground transition-colors">
                                  {link.label}
                              </Link>
                          ))}
                      </nav>
                  </div>
                  <SheetFooter className="p-4 border-t flex-col sm:flex-col sm:space-x-0 space-y-2">
                    <Button variant="ghost" className="w-full justify-start" asChild>
                      <Link href="/login">
                          <LogIn className="h-4 w-4 mr-2" />
                          Login
                      </Link>
                    </Button>
                    <Button className="w-full justify-start" asChild>
                      <Link href="/register">
                          <UserPlus className="h-4 w-4 mr-2" />
                          Sign Up
                      </Link>
                    </Button>
                  </SheetFooter>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}

export default function HomePage() {
  const [isVisible, setIsVisible] = React.useState(false);
  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: '1M+', label: 'Users', gradient: 'from-red-500 to-purple-500', icon: UserPlus },
    { number: '$1B+', label: 'Volume', gradient: 'from-blue-500 to-teal-500', icon: Rocket },
    { number: '100+', label: 'Assets', gradient: 'from-yellow-500 to-orange-500', icon: Star },
    { number: '99.9%', label: 'Uptime', gradient: 'from-green-500 to-lime-500', icon: Shield },
  ];

  const features = [
    { title: 'AI-Powered Insights', description: 'Get real-time trading signals and market analysis from our advanced AI.', icon: Brain, gradient: 'from-red-500 to-orange-500', delay: '0s' },
    { title: 'Secure Wallet', description: 'Your assets are protected with multi-layered security and cold storage.', icon: Shield, gradient: 'from-blue-500 to-sky-500', delay: '0.2s' },
    { title: 'Automated Trading', description: 'Deploy your own trading bots or use our pre-built strategies to trade 24/7.', icon: Bot, gradient: 'from-purple-500 to-pink-500', delay: '0.4s' },
  ];

  const whyChooseUs = [
    { title: 'Cutting-Edge AI', icon: Brain, gradient: 'from-red-400 to-orange-400', bgGradient: 'from-red-50 to-orange-50' },
    { title: 'Bank-Grade Security', icon: Shield, gradient: 'from-blue-400 to-cyan-400', bgGradient: 'from-blue-50 to-cyan-50' },
    { title: '24/7 Support', icon: UserPlus, gradient: 'from-purple-400 to-pink-400', bgGradient: 'from-purple-50 to-pink-50' },
    { title: 'Low Fees', icon: Star, gradient: 'from-yellow-400 to-amber-400', bgGradient: 'from-yellow-50 to-amber-50' },
    { title: 'Instant Transactions', icon: Rocket, gradient: 'from-teal-400 to-emerald-400', bgGradient: 'from-teal-50 to-emerald-50' },
    { title: 'User-Friendly', icon: LogIn, gradient: 'from-indigo-400 to-violet-400', bgGradient: 'from-indigo-50 to-violet-50' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-purple-50 min-h-dvh font-body antialiased">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 px-4">
          <div className="container mx-auto text-center relative z-10">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Badge className="mb-8 bg-gradient-to-r from-red-100 to-purple-100 text-red-700 border-red-200 hover:shadow-lg transition-all duration-300 px-6 py-2 rounded-full text-sm font-medium animate-pulse-glow">
                <Sparkles className="w-4 h-4 mr-2" />
                🤖 Next-Generation AI Trading Platform
              </Badge>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-gray-900 via-red-600 to-purple-600 bg-clip-text text-transparent animate-scale-in">
                  Master Trading
                </span>
                <br />
                <span className="bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-scale-in" style={{animationDelay: '0.2s'}}>
                  with AI Power
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up" style={{animationDelay: '0.4s'}}>
                Experience the future of trading with our revolutionary AI ecosystem. 
                <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent font-semibold"> Every feature powered by advanced AI</span> and secured by blockchain technology.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-slide-up" style={{animationDelay: '0.6s'}}>
                <Link href="/register">
                  <Button size="lg" className="bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 hover:from-red-600 hover:via-purple-600 hover:to-blue-600 text-lg px-10 py-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 rounded-2xl font-semibold">
                    <Rocket className="mr-3 w-6 h-6" />
                    Get Started Free
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-2 border-red-200 text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-purple-50 text-lg px-10 py-6 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
                  <Star className="mr-3 w-6 h-6" />
                  Free Trial
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-slide-up" style={{animationDelay: '0.8s'}}>
              {stats.map((stat, index) => (
                <div key={index} className="group cursor-pointer">
                  <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 bg-white/80 backdrop-blur-sm rounded-2xl">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                        <stat.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                        {stat.number}
                      </div>
                      <div className="text-gray-600 font-medium">{stat.label}</div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-32 px-4 relative">
          <div className="container mx-auto">
            <div className="text-center mb-20">
              <Badge className="mb-6 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-blue-200 px-6 py-2 rounded-full">
                <Brain className="w-4 h-4 mr-2" />
                AI-Powered Features
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-gray-900 to-red-600 bg-clip-text text-transparent">
                  Built for the
                </span>
                <br />
                <span className="bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                  Future of Trading
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <Card key={index} className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden animate-slide-up" style={{animationDelay: feature.delay}}>
                  <CardContent className="p-8 text-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 relative z-10`}>
                      <feature.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 relative z-10 group-hover:text-red-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed relative z-10">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="why-us" className="py-20 md:py-32 px-4 bg-gradient-to-br from-gray-50 to-blue-50 relative">
          <div className="container mx-auto">
            <div className="text-center mb-20">
              <Badge className="mb-6 bg-gradient-to-r from-emerald-100 to-blue-100 text-emerald-700 border-emerald-200 px-6 py-2 rounded-full">
                <Shield className="w-4 h-4 mr-2" />
                Why Choose Us
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-gray-900 to-emerald-600 bg-clip-text text-transparent">
                  Why Traders
                </span>
                <br />
                <span className="bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Trust Us
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
              {whyChooseUs.map((item, index) => (
                <Card key={index} className={`group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 bg-gradient-to-br ${item.bgGradient} rounded-3xl overflow-hidden animate-scale-in`} style={{animationDelay: `${index * 100}ms`}}>
                  <CardContent className="p-6 md:p-8 text-center relative">
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                    <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-3xl bg-gradient-to-r ${item.gradient} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 relative z-10`}>
                      <item.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 relative z-10 group-hover:scale-105 transition-transform">
                      {item.title}
                    </h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 px-4 bg-gradient-to-r from-red-500 via-purple-600 to-blue-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="container mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 animate-scale-in">
              Ready to Start Your
              <br />
              <span className="bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
                AI Trading Journey?
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto animate-slide-up" style={{animationDelay: '0.2s'}}>
              Join millions of traders who have revolutionized their trading with our AI-powered platform
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up" style={{animationDelay: '0.4s'}}>
              <Link href="/register">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 text-xl px-12 py-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 rounded-2xl font-bold">
                  <Rocket className="mr-3 w-6 h-6" />
                  Start Free Today
                  <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
                  AI TradePro
                </span>
                <div className="text-xs text-gray-400">Powered by AI & Blockchain</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-8 text-sm text-gray-400">
              <Link href="#" className="hover:text-red-400 transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-red-400 transition-colors">Terms</Link>
              <Link href="#" className="hover:text-red-400 transition-colors">Support</Link>
              <Link href="#" className="hover:text-red-400 transition-colors">Contact</Link>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 AI TradePro. All rights reserved. Built with ❤️ for traders worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
