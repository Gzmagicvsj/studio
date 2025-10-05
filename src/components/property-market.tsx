"use client";

import type { Property } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Home, Building, Castle } from 'lucide-react';
import { Separator } from './ui/separator';

interface PropertyMarketProps {
  money: number;
  ownedProperties: Property[];
  onBuyProperty: (property: Property) => void;
}

const availableProperties: Property[] = [
  { id: 'studio-apt', name: 'Cozy Studio Apartment', type: 'Studio', price: 75000, description: 'A small, but functional starting point for a rising star.' },
  { id: 'downtown-loft', name: 'Downtown Loft', type: 'Loft', price: 250000, description: 'A stylish, open-plan loft in the heart of the city.' },
  { id: 'suburban-house', name: 'Suburban House', type: 'Apartment', price: 500000, description: 'A spacious house with a backyard, perfect for a growing family or band.' },
  { id: 'luxury-penthouse', name: 'Luxury Penthouse', type: 'Penthouse', price: 1500000, description: 'A stunning penthouse with breathtaking city views.' },
  { id: 'sprawling-mansion', name: 'Sprawling Mansion', type: 'Mansion', price: 5000000, description: 'The ultimate symbol of success, a massive estate with all the amenities.' },
];

const propertyIcons = {
    'Studio': <Home className="w-6 h-6 text-primary" />,
    'Loft': <Building className="w-6 h-6 text-primary" />,
    'Apartment': <Building className="w-6 h-6 text-primary" />,
    'Penthouse': <Castle className="w-6 h-6 text-primary" />,
    'Mansion': <Castle className="w-6 h-6 text-primary" />
};

export default function PropertyMarket({ money, ownedProperties, onBuyProperty }: PropertyMarketProps) {
  const isOwned = (propertyId: string) => ownedProperties.some(p => p.id === propertyId);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Property Market</CardTitle>
          <CardDescription>Invest your earnings in real estate to grow your portfolio.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {availableProperties.map(prop => (
            <Card key={prop.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-headline">{prop.name}</CardTitle>
                    {propertyIcons[prop.type]}
                </div>
                <CardDescription>${prop.price.toLocaleString()}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{prop.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button 
                  onClick={() => onBuyProperty(prop)}
                  disabled={money < prop.price || isOwned(prop.id)} 
                  className="w-full"
                >
                  {isOwned(prop.id) ? 'Owned' : 'Buy'}
                </Button>
              </div>
            </Card>
          ))}
        </CardContent>
      </Card>
      
      {ownedProperties.length > 0 && (
        <Card>
            <CardHeader>
                <CardTitle>Your Properties</CardTitle>
                <CardDescription>Your collection of owned real estate.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {ownedProperties.map((prop, index) => (
                        <div key={prop.id}>
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-semibold">{prop.name}</h3>
                                    <p className="text-sm text-muted-foreground">{prop.type}</p>
                                </div>
                                <p className="font-medium">${prop.price.toLocaleString()}</p>
                            </div>
                            {index < ownedProperties.length - 1 && <Separator className="mt-4" />}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      )}

    </div>
  );
}
