"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Mic, User, Music } from "lucide-react";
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
});

type PersonaFormValues = z.infer<typeof personaFormSchema>;

const genres = ['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Country', 'Indie'];

interface ArtistPersonaFormProps {
  onPersonaCreated: (persona: ArtistPersona) => void;
}

export default function ArtistPersonaForm({ onPersonaCreated }: ArtistPersonaFormProps) {
  const form = useForm<PersonaFormValues>({
    resolver: zodResolver(personaFormSchema),
    defaultValues: {
      name: "",
      genre: "",
    },
  });

  function onSubmit(data: PersonaFormValues) {
    onPersonaCreated(data);
  }

  return (
    <div className="p-4">
      <Card className="max-w-3xl mx-auto border-primary/20 shadow-lg shadow-primary/10 bg-card/50">
        <CardHeader>
          <CardTitle className="font-bold text-3xl flex items-center gap-2">
              <User className="w-8 h-8 text-primary" /> Create Your Artist Persona
          </CardTitle>
          <CardDescription>
            Define your artist's identity. This will shape your music, your career, and your story.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                          <FormItem>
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
              </div>
              
              <div className="flex justify-end">
                  <Button type="submit" size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-bold shadow-lg">
                  Create Artist
                  </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
