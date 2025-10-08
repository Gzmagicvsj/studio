
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import type { Song, RecordDeal } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Megaphone, Music } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

interface MarketingManagerProps {
    releasedSongs: Song[];
    onMarketingCampaign: (songTitle: string, campaignType: string, cost: number, boostStrength: number) => void;
    currentDeal: RecordDeal | null;
}

const campaigns = [
    { id: 'social', name: 'Social Media Blitz', cost: 500, boost: 2.5, description: 'Aggressive promotion on StageGram and Chirper.' },
    { id: 'playlist', name: 'Playlist Pitching', cost: 2000, boost: 5.0, description: 'Pitch your song to major Amplify playlist curators.' },
    { id: 'influencer', name: 'Influencer Campaign', cost: 10000, boost: 8.0, description: 'Partner with top VidStream creators to feature your song.' },
    { id: 'blog', name: 'Blog Outreach', cost: 1000, boost: 3.0, description: 'Get your song reviewed by popular music blogs.' },
];

export default function MarketingManager({ releasedSongs, onMarketingCampaign, currentDeal }: MarketingManagerProps) {
    const [selectedSong, setSelectedSong] = useState('');
    const [selectedCampaign, setSelectedCampaign] = useState('');
    const { toast } = useToast();

    const hasFreePitchingPerk = currentDeal?.perks?.includes('free_playlist_pitching');

    const handleRunCampaign = () => {
        if (!selectedSong || !selectedCampaign) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please select a song and a campaign type.',
            });
            return;
        }
        
        const campaignDetails = campaigns.find(c => c.id === selectedCampaign);
        if (!campaignDetails) return;

        let finalCost = campaignDetails.cost;
        if (campaignDetails.id === 'playlist' && hasFreePitchingPerk) {
            finalCost = 0;
        }

        onMarketingCampaign(selectedSong, campaignDetails.id, finalCost, campaignDetails.boost);
        setSelectedSong('');
        setSelectedCampaign('');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Marketing Manager</CardTitle>
                <CardDescription>Launch marketing campaigns to boost your songs' performance.</CardDescription>
                {currentDeal && (
                    <CardDescription className="pt-1 text-primary">
                        Campaigns funded by {currentDeal.name}
                    </CardDescription>
                )}
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label className="flex items-center gap-2"><Music /> Select Song</Label>
                    <Select onValueChange={setSelectedSong} value={selectedSong}>
                        <SelectTrigger>
                            <SelectValue placeholder="Choose a song to promote..." />
                        </SelectTrigger>
                        <SelectContent>
                            {releasedSongs.length > 0 ? (
                                releasedSongs.map(song => (
                                    <SelectItem key={song.id} value={song.title}>{song.title}</SelectItem>
                                ))
                            ) : (
                                <div className="p-4 text-center text-sm text-muted-foreground">No released songs.</div>
                            )}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2"><Megaphone /> Select Campaign</Label>
                    <RadioGroup value={selectedCampaign} onValueChange={setSelectedCampaign}>
                        {campaigns.map(campaign => {
                            const isFree = campaign.id === 'playlist' && hasFreePitchingPerk;
                            const isLabelFunded = !!currentDeal;
                            const cost = campaigns.find(c => c.id === campaign.id)!.cost;

                            return (
                                <Card key={campaign.id} className="p-3">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor={campaign.id} className="flex flex-col gap-1 cursor-pointer">
                                            <span className="font-bold">{campaign.name}</span>
                                            <span className="text-xs text-muted-foreground">{campaign.description}</span>
                                        </Label>
                                        <div className="text-right">
                                            <div className="flex items-center gap-2">
                                                {isFree ? (
                                                    <Badge variant="secondary" className="bg-green-500/20 text-green-300">Free with Label</Badge>
                                                ) : isLabelFunded ? (
                                                    <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">Covered by Label</Badge>
                                                ) : null}
                                                <p className={`font-semibold ${isFree || isLabelFunded ? 'line-through text-muted-foreground' : ''}`}>
                                                    ${cost.toLocaleString()}
                                                </p>
                                                <RadioGroupItem value={campaign.id} id={campaign.id} />
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            )
                        })}
                    </RadioGroup>
                </div>
                
                <div className="flex justify-end pt-4">
                    <Button onClick={handleRunCampaign} disabled={!selectedSong || !selectedCampaign}>
                        Run Campaign {currentDeal && <Badge variant="outline" className="ml-2 bg-transparent border-primary-foreground/50 text-primary-foreground">Funded</Badge>}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

    