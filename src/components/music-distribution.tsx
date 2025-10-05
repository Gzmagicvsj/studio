
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { CheckCircle, Megaphone, DollarSign, Music, BarChart, Loader2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar } from 'recharts';
import { BarChart as RechartsBarChart } from 'recharts';
import { useToast } from '@/hooks/use-toast';


const distributors = [
    {
        name: 'Live Life Distro',
        description: 'Boutique distribution for independent artists. High touch, high quality.',
        fee: '15% of royalties'
    },
    {
        name: 'TuneCore',
        description: 'Flat fee distribution to all major platforms. Keep 100% of your royalties.',
        fee: '$9.99 per single / $29.99 per album'
    },
    {
        name: 'DistroKid',
        description: 'Unlimited uploads for a yearly fee. Known for its speed and simplicity.',
        fee: '$19.99 per year'
    }
];

const chartData = [
  { month: "January", earnings: 186 },
  { month: "February", earnings: 305 },
  { month: "March", earnings: 237 },
  { month: "April", earnings: 73 },
  { month: "May", earnings: 209 },
  { month: "June", earnings: 214 },
]

const chartConfig = {
  earnings: {
    label: "Earnings",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const marketingCampaigns = [
    { id: 'social', name: 'Social Media Blitz', cost: 500, description: 'Boosts your song on all major social platforms.' },
    { id: 'playlist', name: 'Playlist Pitching', cost: 1500, description: 'Pitches your song to major playlist curators.' },
    { id: 'influencer', name: 'Influencer Campaign', cost: 3000, description: 'Gets your song in front of popular content creators.' },
];

const DistributionDashboard = ({ partnerName }: { partnerName: string }) => {
    const { toast } = useToast();
    const [runningCampaigns, setRunningCampaigns] = useState<string[]>([]);

    const handleRunCampaign = (campaignId: string) => {
        setRunningCampaigns(prev => [...prev, campaignId]);
        
        toast({
            title: "Campaign Started!",
            description: `Your marketing campaign is now active.`
        });

        // Simulate campaign ending
        setTimeout(() => {
             setRunningCampaigns(prev => prev.filter(id => id !== campaignId));
        }, 5000);
    }
    
    return (
        <Card className="bg-background/50">
            <CardHeader>
                <CardTitle>Distribution Dashboard</CardTitle>
                <CardDescription>Managing your releases with <span className="font-bold text-primary">{partnerName}</span>.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="royalties">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="releases"><Music className="w-4 h-4 mr-2" />Releases</TabsTrigger>
                        <TabsTrigger value="marketing"><Megaphone className="w-4 h-4 mr-2" />Marketing</TabsTrigger>
                        <TabsTrigger value="royalties"><DollarSign className="w-4 h-4 mr-2" />Royalties</TabsTrigger>
                    </TabsList>
                    <TabsContent value="releases" className="mt-4">
                        <div className="text-center py-8">
                            <p className="text-muted-foreground">Your released songs will appear here once you distribute them.</p>
                        </div>
                    </TabsContent>
                    <TabsContent value="marketing" className="mt-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            {marketingCampaigns.map(campaign => (
                                <Card key={campaign.id}>
                                    <CardHeader>
                                        <CardTitle className="text-lg">{campaign.name}</CardTitle>
                                        <CardDescription>{campaign.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex flex-col justify-between h-full">
                                        <p className="font-bold text-primary">${campaign.cost.toLocaleString()}</p>
                                        <Button 
                                            className="mt-4 w-full" 
                                            onClick={() => handleRunCampaign(campaign.id)}
                                            disabled={runningCampaigns.includes(campaign.id)}
                                        >
                                            {runningCampaigns.includes(campaign.id) ? (
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            ) : (
                                                <Megaphone className="w-4 h-4 mr-2" />
                                            )}
                                            {runningCampaigns.includes(campaign.id) ? 'Running...' : 'Run Campaign'}
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="royalties" className="mt-4">
                         <Card>
                            <CardHeader>
                                <CardTitle>Royalty Tracking</CardTitle>
                                <CardDescription>January - June 2024</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                                    <RechartsBarChart accessibilityLayer data={chartData}>
                                        <Bar dataKey="earnings" fill="var(--color-earnings)" radius={4} />
                                        <ChartTooltip
                                            cursor={false}
                                            content={<ChartTooltipContent hideLabel />}
                                        />
                                    </RechartsBarChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
};


export default function MusicDistribution() {
  const [selectedDistributor, setSelectedDistributor] = useState<string | null>(null);

  if (selectedDistributor) {
    return <DistributionDashboard partnerName={selectedDistributor} />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Music Distribution</CardTitle>
        <CardDescription>Choose a partner to release your music to the world's biggest streaming platforms.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {distributors.map((distro, index) => (
            <Card key={index} className="flex flex-col md:flex-row items-start p-4 gap-4">
                <div className="flex-grow">
                    <h3 className="font-bold text-lg">{distro.name}</h3>
                    <p className="text-sm text-muted-foreground">{distro.description}</p>
                    <p className="text-sm font-semibold mt-2">Fee: {distro.fee}</p>
                </div>
                <div className="w-full md:w-auto flex-shrink-0">
                    <Button variant="outline" className="w-full" onClick={() => setSelectedDistributor(distro.name)}>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Select Partner
                    </Button>
                </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
