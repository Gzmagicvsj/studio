
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '@/hooks/use-toast';
import type { MerchItem, ReleaseProject } from '@/lib/types';
import Image from 'next/image';
import { PackagePlus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MerchManagerProps {
    currentMerch: MerchItem[];
    releasedProjects: ReleaseProject[];
    onCreateMerch: (item: Omit<MerchItem, 'id' | 'sold'>) => void;
}

const merchTypes = [
    { id: 'T-Shirt', name: 'T-Shirt', cost: 500, basePrice: 25 },
    { id: 'Hoodie', name: 'Hoodie', cost: 1500, basePrice: 50 },
    { id: 'Vinyl', name: 'Vinyl', cost: 2000, basePrice: 40 },
    { id: 'Cap', name: 'Cap', cost: 300, basePrice: 20 },
];

const clothingBrands = ['None', 'Supreme', 'Stüssy', 'Off-White', 'Nike', 'Adidas', 'Fear of God'];

const getPlaceholderImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
}

export default function MerchManager({ currentMerch, releasedProjects, onCreateMerch }: MerchManagerProps) {
    const { toast } = useToast();
    const [name, setName] = useState('');
    const [type, setType] = useState<MerchItem['type']>('T-Shirt');
    const [price, setPrice] = useState('25');
    const [selectedProject, setSelectedProject] = useState<string>('');
    const [collabBrand, setCollabBrand] = useState<string>('None');

    useEffect(() => {
        if (type === 'Vinyl' && releasedProjects.length > 0) {
            const project = releasedProjects.find(p => p.id.toString() === selectedProject);
            if (project) {
                setName(`${project.title} - Vinyl`);
            } else {
                 setName('');
            }
        } else if (type !== 'Vinyl') {
            setName('');
        }
    }, [type, selectedProject, releasedProjects]);

    const handleCreateMerch = () => {
        const merchTypeDetails = merchTypes.find(t => t.id === type);
        if (!name || !type || !price || !merchTypeDetails) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please fill out all fields.',
            });
            return;
        }

        if (type === 'Vinyl' && !selectedProject) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please select a project for the vinyl release.',
            });
            return;
        }

        const finalName = collabBrand !== 'None' && type !== 'Vinyl' ? `${name} (x ${collabBrand})` : name;

        const merchItem = {
            name: finalName,
            type,
            price: parseInt(price),
            creationCost: merchTypeDetails.cost + (collabBrand !== 'None' ? 5000 : 0), // Add cost for collab
            image: getPlaceholderImage('new-merch')?.imageUrl || '',
            projectId: type === 'Vinyl' ? parseInt(selectedProject) : undefined,
            collabBrand: collabBrand !== 'None' ? collabBrand : undefined,
        };

        onCreateMerch(merchItem);

        setName('');
        setType('T-Shirt');
        setPrice('25');
        setSelectedProject('');
        setCollabBrand('None');
    };
    
    const isClothing = type === 'T-Shirt' || type === 'Hoodie' || type === 'Cap';

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Merch</CardTitle>
                    <CardDescription>Design and price new items for your fans. Collaborate with famous brands or press your albums to vinyl.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label htmlFor="merch-type">Item Type</Label>
                            <Select value={type} onValueChange={(val: MerchItem['type']) => {
                                setType(val);
                                setPrice(merchTypes.find(t => t.id === val)?.basePrice.toString() || '25');
                                if (val !== 'Vinyl') setSelectedProject('');
                            }}>
                                <SelectTrigger id="merch-type">
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {merchTypes.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="merch-price">Sale Price</Label>
                            <Input id="merch-price" type="number" value={price} onChange={e => setPrice(e.target.value)} />
                        </div>
                       
                        {type === 'Vinyl' ? (
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="vinyl-project">Project</Label>
                                <Select value={selectedProject} onValueChange={setSelectedProject}>
                                     <SelectTrigger id="vinyl-project">
                                        <SelectValue placeholder="Select a project for the vinyl" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {releasedProjects.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.title} ({p.type})</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="merch-name">Item Name</Label>
                                <Input id="merch-name" placeholder="e.g., 'Tour 2024 Tee'" value={name} onChange={e => setName(e.target.value)} />
                            </div>
                        )}

                        {isClothing && (
                            <div className="space-y-2">
                                <Label htmlFor="collab-brand">Brand Collaboration (Optional)</Label>
                                <Select value={collabBrand} onValueChange={setCollabBrand}>
                                    <SelectTrigger id="collab-brand">
                                        <SelectValue placeholder="Select a brand to collaborate with" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {clothingBrands.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    </div>
                     <div className="flex justify-end pt-2">
                        <Button onClick={handleCreateMerch}>
                            <PackagePlus className="w-4 h-4 mr-2" />
                            Create Item
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Your Merch Store</CardTitle>
                    <CardDescription>Items currently available for sale.</CardDescription>
                </CardHeader>
                <CardContent>
                    {currentMerch.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {currentMerch.map(item => (
                                <Card key={item.id} className="overflow-hidden">
                                    <div className="aspect-square bg-muted">
                                         <Image src={item.image} alt={item.name} width={200} height={200} className="w-full h-full object-cover"/>
                                    </div>
                                    <div className="p-3">
                                        <h3 className="font-bold truncate">{item.name}</h3>
                                        <p className="text-sm font-semibold">${item.price}</p>
                                        <p className="text-xs text-muted-foreground">{item.sold} sold</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground py-8">
                            <p>No merch created yet.</p>
                            <p className="text-xs">Create your first item above to start selling to fans!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
