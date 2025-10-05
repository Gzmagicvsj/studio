"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { CheckCircle, Radio } from 'lucide-react';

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

export default function MusicDistribution() {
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
                <div className="w-full md:w-auto">
                    <Button variant="outline" className="w-full">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Select Partner
                    </Button>
                </div>
            </Card>
          ))}
        </div>

        <div className="text-center pt-4">
            <h3 className="text-lg font-semibold text-muted-foreground">Feature Under Development</h3>
            <p>Full distribution management, marketing campaigns, and royalty tracking coming soon!</p>
        </div>
      </CardContent>
    </Card>
  );
}
