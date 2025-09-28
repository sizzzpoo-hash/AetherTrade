'use client';

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import TVChart, { type TVChartHandle } from '@/components/chart/tv-chart';
import { useAppContext } from '@/context/AppContext';
import { analyzeChartAndGenerateTradeSignal, AnalyzeChartAndGenerateTradeSignalOutput } from '@/ai/flows/analyze-chart-and-generate-trade-signal';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Zap, Target, ShieldX, ChevronsRight, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { coin, addAnalysisToHistory, isGenerating, setIsGenerating } = useAppContext();
  const [analysisResult, setAnalysisResult] = useState<AnalyzeChartAndGenerateTradeSignalOutput | null>(null);
  const chartRef = useRef<TVChartHandle>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!chartRef.current) return;

    const canvas = chartRef.current.takeScreenshot();
    if (!canvas) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not capture chart screenshot.",
      });
      return;
    }

    const dataUri = canvas.toDataURL('image/png');
    
    setIsGenerating(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeChartAndGenerateTradeSignal({
        chartDataUri: dataUri,
        coinType: coin,
      });
      setAnalysisResult(result);
      addAnalysisToHistory({ coin, analysis: result });
      toast({
        title: "Analysis Complete",
        description: "AI has generated a new trade signal.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "An error occurred while analyzing the chart.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="flex-1 p-4 md:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
          <p className="text-muted-foreground">Analyze crypto charts with the power of AI.</p>
        </div>
        <Button onClick={handleAnalyze} disabled={isGenerating} size="lg">
          <Wand2 className="mr-2" />
          {isGenerating ? 'Analyzing...' : 'Generate AI Analysis'}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{coin} Chart</CardTitle>
          <CardDescription>Candlestick chart for analysis. AI analysis is based on a snapshot of this view.</CardDescription>
        </CardHeader>
        <CardContent>
          <TVChart ref={chartRef} coin={coin} />
        </CardContent>
      </Card>

      {isGenerating && <LoadingAnalysis />}
      {analysisResult && <AnalysisDisplay result={analysisResult} />}

    </main>
  );
}

const LoadingAnalysis = () => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Wand2 className="animate-pulse text-primary" />
        AI Analysis
      </CardTitle>
      <CardDescription>Our AI is analyzing the chart. This may take a moment...</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
       <div className="w-full h-6 bg-muted rounded-md animate-pulse"></div>
       <div className="w-3/4 h-6 bg-muted rounded-md animate-pulse"></div>
       <div className="w-full h-24 bg-muted rounded-md animate-pulse mt-6"></div>
    </CardContent>
  </Card>
);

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
            <p className={`text-xl font-bold font-mono ${colorClass}`}>{value}</p>
        </div>
    );
};

const AnalysisDisplay = ({ result }: { result: AnalyzeChartAndGenerateTradeSignalOutput }) => (
    <Card className="bg-card/50 border-primary/20">
        <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2 font-headline">
                <Zap />
                AI-Generated Trade Signal
            </CardTitle>
            <CardDescription className="pt-2">{result.analysisSummary}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <InfoBox icon={ChevronsRight} label="Entry Price Range" value={result.tradeSignal.entryPriceRange} type="entry" />
                <InfoBox icon={ShieldX} label="Stop Loss" value={result.tradeSignal.stopLoss} type="stop" />
                {result.tradeSignal.takeProfitLevels.map((tp, i) => (
                    <InfoBox key={i} icon={Target} label={`Take Profit ${i + 1}`} value={tp} type="profit" />
                ))}
            </div>
        </CardContent>
    </Card>
);
