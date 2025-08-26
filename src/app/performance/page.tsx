
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PerformancePage() {
  const router = useRouter();

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto py-6 px-4 md:px-6 pb-24 md:pb-8">
        <div className="flex items-center gap-4 mb-8">
             <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => router.back()}>
                <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">Portfolio</h1>
                <p className="text-muted-foreground">Review your trading performance and asset allocation.</p>
            </div>
        </div>
        
        <Card className="shadow-sm">
            <CardContent className="p-0">
                <div className="text-center py-24 text-muted-foreground">
                    <Briefcase className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">Portfolio page is under construction.</h3>
                    <p>Check back later to see your performance metrics.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

    