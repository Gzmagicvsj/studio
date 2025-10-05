"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Mic, User, Music, Star, Pen, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { ArtistPersona } from "@/lib/types";

const personaFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  genre: z.string().min(1, "Please select a genre."),
  popularity: z.string().min(1, "Please select a popularity level."),
  backstory: z.string().min(10, "Backstory must be at least 10 characters."),
  style: z.string().min(10, "Style description must be at least 10 characters."),
});

type PersonaFormValues = z.infer<typeof personaFormSchema>;

const genres = ['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Country', 'Indie'];
const popularityLevels = ['Rising Star', 'Established Act', 'Global Superstar'];

interface ArtistPersonaFormProps {
  onPersonaCreated: (persona: ArtistPersona) => void;
}

export default function ArtistPersonaForm({ onPersonaCreated }: ArtistPersonaFormProps) {
  const form = useForm<PersonaFormValues>({
    resolver: zodResolver(personaFormSchema),
    defaultValues: {
      name: "",
      genre: "",
      popularity: "",
      backstory: "",
      style: "",
    },
  });

  function onSubmit(data: PersonaFormValues) {
    onPersonaCreated(data);
  }

  return (
    <Card className="max-w-3xl mx-auto border-primary/20 shadow-lg shadow-primary/10">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <User className="w-8 h-8 text-primary" /> Create Your Artist Persona
        </CardTitle>
        <CardDescription>
          Define your artist's identity. This will shape your music, your career, and your story.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="md:col-span-3">
                        <FormLabel className="flex items-center gap-2"><Mic /> Artist Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., The Cosmic Drifters" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="genre"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-2"><Music /> Genre</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a genre" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {genres.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="popularity"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel className="flex items-center gap-2"><Star /> Popularity</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a starting popularity" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {popularityLevels.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            
            <FormField
              control={form.control}
              name="backstory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Pen /> Artist Backstory</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your artist's journey, their motivations, and where they come from..."
                      className="resize-y min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="style"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Palette /> Visual Style</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your artist's fashion, album art aesthetic, and stage presence..."
                      className="resize-y min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
                <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Begin Career
                </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
