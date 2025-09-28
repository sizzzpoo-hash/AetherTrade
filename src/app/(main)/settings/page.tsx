'use client';

import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { COIN_OPTIONS } from '@/lib/constants';
import type { Coin } from '@/context/AppContext';

export default function SettingsPage() {
  const { coin, setCoin } = useAppContext();

  return (
    <main className="flex-1 p-4 md:p-8 space-y-8">
      <div className="flex items-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trading Pair</CardTitle>
          <CardDescription>Select the cryptocurrency pair you want to analyze on the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="max-w-md">
          <div className="space-y-2">
            <Label htmlFor="coin-select">Coin</Label>
            <Select value={coin} onValueChange={(value: Coin) => setCoin(value)}>
              <SelectTrigger id="coin-select" className="w-full">
                <SelectValue placeholder="Select a coin" />
              </SelectTrigger>
              <SelectContent>
                {COIN_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
