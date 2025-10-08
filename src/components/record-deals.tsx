
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { RecordDeal } from '@/lib/types';
import { Building, Handshake, CheckCircle } from 'lucide-react';

interface RecordDealsProps {
    onSignDeal: (deal: RecordDeal) => void;
    currentDeal: RecordDeal | null;
}

const availableDeals: RecordDeal[] = [
    { id: 'indie', name: 'Indie Hits Records', type: 'Indie', description: 'A small, passionate label known for breaking new artists. Less money upfront, but more creative freedom.', advance: 25000, royaltySplit: 20 },
    { id: 'major', name: 'Global Music Group', type: 'Major', description: 'A music industry giant. Massive marketing power and a huge advance, but they take a bigger cut.', advance: 250000, royaltySplit: 50 },
];

export default function RecordDeals({ onSignDeal, currentDeal }: RecordDealsProps) {

    if (currentDeal) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>You're Signed!</CardTitle>
                    <CardDescription>You are currently signed to {currentDeal.name}.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-center">
                        <CheckCircle className="w-12 h-12 text-primary mx-auto mb-2" />
                        <h3 className="text-xl font-bold">{currentDeal.name}</h3>
                        <Badge className="mt-1">{currentDeal.type} Label</Badge>
                        <p className="text-sm mt-4">
                            Your deal provides an advance of <span className="font-bold">${currentDeal.advance.toLocaleString()}</span> and the label takes a <span className="font-bold">{currentDeal.royaltySplit}%</span> cut of your royalties.
                        </p>
                    </div>
                </CardContent>
            </Card>
        )
    }
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>Record Deals</CardTitle>
                <CardDescription>Attract attention from labels and sign a deal to boost your career.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {availableDeals.map(deal => (
                    <Card key={deal.id}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="flex items-center gap-2"><Building className="w-5 h-5" />{deal.name}</CardTitle>
                                    <Badge variant="outline" className="mt-1">{deal.type} Label</Badge>
                                </div>
                                <p className="text-2xl font-bold text-green-400">+${deal.advance.toLocaleString()}</p>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">{deal.description}</p>
                            <div>
                                <p className="font-bold">Royalty Split: <span className="text-primary">{deal.royaltySplit}%</span> to label</p>
                            </div>
                            <div className="flex justify-end">
                                <Button onClick={() => onSignDeal(deal)}>
                                    <Handshake className="w-4 h-4 mr-2" />
                                    Sign Deal
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
    );
}

    