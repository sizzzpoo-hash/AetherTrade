'use client';

import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { History, Target, ShieldX, ChevronsRight } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HistoryPage() {
  const { history } = useAppContext();

  return (
    <main className="flex-1 p-4 md:p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Analysis History</h1>
      </div>

      {history.length === 0 ? (
        <Card className="text-center py-12 border-dashed">
          <CardHeader>
            <div className="mx-auto bg-muted rounded-full p-4 w-fit">
              <History className="w-8 h-8 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">No History Yet</CardTitle>
            <CardDescription>Generate an AI analysis on the dashboard to see your history here.</CardDescription>
            <CardContent>
              <Button asChild className="mt-4">
                <Link href="/">Go to Dashboard</Link>
              </Button>
            </CardContent>
          </CardHeader>
        </Card>
      ) : (
        <Accordion type="single" collapsible className="w-full space-y-4">
          {history.map((item) => (
            <AccordionItem value={item.id} key={item.id} className="bg-card border-none rounded-lg shadow-sm">
              <AccordionTrigger className="p-6 hover:no-underline">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-md bg-primary/20 text-primary">
                    <span className="font-bold w-8 text-center inline-block">{item.coin.split('/')[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-left">{item.coin} Analysis</p>
                    <p className="text-sm text-muted-foreground text-left">
                      {format(item.timestamp, "MMMM d, yyyy 'at' h:mm a")}
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <p className="text-muted-foreground mb-4">{item.analysis.analysisSummary}</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <InfoBox icon={ChevronsRight} label="Entry Price Range" value={item.analysis.tradeSignal.entryPriceRange} type="entry" />
                  <InfoBox icon={ShieldX} label="Stop Loss" value={item.analysis.tradeSignal.stopLoss} type="stop" />
                  {item.analysis.tradeSignal.takeProfitLevels.map((tp, i) => (
                      <InfoBox key={i} icon={Target} label={`Take Profit ${i + 1}`} value={tp} type="profit" />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </main>
  );
}

const InfoBox = ({ icon: Icon, label, value, type }: { icon: React.ElementType, label: string, value: string, type: 'entry' | 'stop' | 'profit' }) => {
    const colorClass = {
        entry: 'text-primary',
        stop: 'text-destructive',
        profit: 'text-accent'
    }[type];

    return (
        <div className="p-4 bg-background/50 rounded-lg flex flex-col items-center justify-center gap-2 border">
            <div className="flex items-center gap-2 text-muted-foreground">
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{label}</span>
            </div>
            <p className={`text-lg font-bold font-mono ${colorClass}`}>{value}</p>
        </div>
    );
};
