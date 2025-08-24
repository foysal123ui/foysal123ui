
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BarChart, CheckCircle, ClipboardList, LineChart, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  const features = [
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: 'Real-time Market Data',
      description: 'Get up-to-date market data through real-time connectivity like WebSockets.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Secure and Reliable',
      description: 'Keep your assets and data secure with Firebase Auth, App Check, and Cloud Functions.',
    },
    {
      icon: <ClipboardList className="h-8 w-8 text-primary" />,
      title: 'Paper Trading',
      description: 'Practice and improve your trading strategies using virtual funds without any risk.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Advanced Charting',
      description: 'Perform in-depth market analysis using powerful charting tools and indicators.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-background to-slate-900">
      <Header />
      <main className="flex-1">
        <section className="container grid items-center gap-8 py-12 md:py-20 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Unlock Your Trading Potential! <span className="inline-block animate-bounce">🚀</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Seize the market's opportunities. Your journey to financial freedom starts here. <span className="inline-block animate-pulse">✨</span>
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/register">
                  Start Trading <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                Access Demo
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="relative">
              <Image
                src="https://placehold.co/600x800.png"
                alt="Broker"
                width={600}
                height={800}
                className="rounded-lg object-cover"
                data-ai-hint="professional businessman"
              />
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-24 bg-secondary/50">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">
                A platform built for you
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We have combined the best features to enhance your trading experience.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center transition-transform hover:-translate-y-1 bg-secondary/50 border-border">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="mt-2 text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-16 sm:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">
                Choose the right plan
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Simple and transparent pricing, no hidden fees.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:max-w-3xl mx-auto">
              <Card className="flex flex-col bg-secondary/50 border-border">
                <CardHeader>
                  <CardTitle>Paper Trading</CardTitle>
                  <CardDescription>Ideal for testing your strategies.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <div>
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-xl font-normal text-muted-foreground">/month</span>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span>$100,000 virtual funds</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span>Real-time market data</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span>Basic trading tools</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/register">Start for free</Link>
                  </Button>
                </CardFooter>
              </Card>
              <Card className="border-primary flex flex-col bg-secondary/50">
                <CardHeader>
                  <CardTitle>Pro Trader</CardTitle>
                  <CardDescription>Advanced features for the real market.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <p className="text-4xl font-bold">
                    Coming Soon
                  </p>
                   <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>All paper features</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>Real broker integration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>Advanced order types</span>
                    </li>
                     <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>API access</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Notify Me</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
