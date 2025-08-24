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
      title: 'রিয়েল-টাইম মার্কেট ডেটা',
      description: 'ওয়েবsocket-এর মতো রিয়েল-টাইম কানেক্টিভিটির মাধ্যমে আপ-টু-ডেট মার্কেট ডেটা পান।',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'নিরাপদ এবং নির্ভরযোগ্য',
      description: 'Firebase Auth, App Check এবং ক্লাউড ফাংশন দিয়ে আপনার সম্পদ এবং ডেটা সুরক্ষিত রাখুন।',
    },
    {
      icon: <ClipboardList className="h-8 w-8 text-primary" />,
      title: 'পেপার ট্রেডিং',
      description: 'কোনো ঝুঁকি ছাড়াই ভার্চুয়াল ফান্ড ব্যবহার করে আপনার ট্রেডিং কৌশলগুলি অনুশীলন এবং উন্নত করুন।',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'অ্যাডভান্সড চার্টিং',
      description: 'শক্তিশালী চার্টিং টুলস এবং ইন্ডিকেটর ব্যবহার করে বাজারের গভীর বিশ্লেষণ করুন।',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              প্রফেশনাল ট্রেডিং, আপনার হাতের মুঠোয়
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              রিয়েল-টাইম ডেটা, নিরাপদ ট্রেডিং, এবং পেপার ট্রেডিং দিয়ে আপনার যাত্রা শুরু করুন। আমাদের প্ল্যাটফর্ম আপনাকে সফল হওয়ার জন্য প্রয়োজনীয় সমস্ত টুলস সরবরাহ করে।
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="#">
                  শুরু করুন <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                আরও জানুন
              </Button>
            </div>
          </div>
          <div className="relative mx-auto mt-12 w-full max-w-5xl">
            <div className="absolute -top-8 -left-8 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob [animation-delay:2s]"></div>
            <div className="relative">
              <Image
                src="https://placehold.co/1200x600.png"
                alt="Dashboard Preview"
                width={1200}
                height={600}
                className="rounded-lg border bg-card shadow-2xl"
                data-ai-hint="finance chart dashboard"
              />
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-24 bg-secondary">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">
                আপনার জন্য তৈরি একটি প্ল্যাটফর্ম
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                আমরা আপনার ট্রেডিং অভিজ্ঞতা উন্নত করতে সেরা বৈশিষ্ট্যগুলি একত্রিত করেছি।
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center transition-transform hover:-translate-y-1">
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
                সঠিক প্ল্যান বেছে নিন
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                সহজ এবং স্বচ্ছ মূল্য নির্ধারণ, কোনো লুকানো ফি নেই।
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:max-w-3xl mx-auto">
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle>পেপার ট্রেডিং</CardTitle>
                  <CardDescription>আপনার কৌশল পরীক্ষা করার জন্য আদর্শ।</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <div>
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-xl font-normal text-muted-foreground">/মাস</span>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span>$100,000 ভার্চুয়াল ফান্ড</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span>রিয়েল-টাইম মার্কেট ডেটা</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span>বেসিক ট্রেডিং টুলস</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">বিনামূল্যে শুরু করুন</Button>
                </CardFooter>
              </Card>
              <Card className="border-primary flex flex-col">
                <CardHeader>
                  <CardTitle>প্রো ট্রেডার</CardTitle>
                  <CardDescription>আসল বাজারের জন্য উন্নত বৈশিষ্ট্য।</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <p className="text-4xl font-bold">
                    শীঘ্রই আসছে
                  </p>
                   <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>সমস্ত পেপার বৈশিষ্ট্য</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>রিয়েল ব্রোকার ইন্টিগ্রেশন</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>উন্নত অর্ডার প্রকার</span>
                    </li>
                     <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>API অ্যাক্সেস</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">আমাকে অবহিত করুন</Button>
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
