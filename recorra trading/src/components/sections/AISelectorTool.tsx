'use client';

import React, {useState} from 'react';
import {suggestMetals, type SuggestedMetalsOutput} from '@/ai/flows/metal-selector-flow';
import {Button} from '@/components/ui/button';
import {Textarea} from '@/components/ui/textarea';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Loader2, Sparkles, CheckCircle2} from 'lucide-react';

export function AISelectorTool() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestedMetalsOutput | null>(null);

  const handleSuggest = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const output = await suggestMetals({requirements: query});
      setResult(output);
    } catch (error) {
      console.error('AI Selection Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-spacing bg-white border-y border-black/5">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <div className="space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-bold uppercase tracking-widest">
            <Sparkles size={14} />
            <span>AI Powered</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-brand-greyDark">Intelligent Metal Selector</h2>
          <p className="text-brand-greyDark/60 max-w-2xl mx-auto">
            Describe your industrial project requirements, and our AI expert will analyze the best metal candidates from our inventory.
          </p>
        </div>

        <div className="bg-brand-greyDark p-8 md:p-12 shadow-2xl relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Sparkles size={120} className="text-brand-gold" />
          </div>
          
          <div className="space-y-6 relative z-10">
            <label className="text-white/70 text-sm font-medium">Describe your needs (e.g., "I need a lightweight material for high-altitude aerospace parts with high corrosion resistance")</label>
            <Textarea
              placeholder="Enter industrial requirements..."
              className="bg-white/5 border-white/10 text-white min-h-[120px] focus:border-brand-gold ring-brand-gold rounded-none text-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button
              className="w-full bg-brand-gold hover:bg-brand-goldDark text-brand-greyDark h-16 rounded-none font-bold text-lg"
              onClick={handleSuggest}
              disabled={loading || !query.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 animate-spin" /> ANALYZING SPECS...
                </>
              ) : (
                'GET EXPERT SUGGESTIONS'
              )}
            </Button>
          </div>
        </div>

        {result && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {result.suggestions.map((item, idx) => (
              <Card key={idx} className="border-brand-gold/30 rounded-none shadow-lg text-left bg-white">
                <CardHeader className="border-b border-black/5 pb-4">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-brand-greyDark font-headline text-xl">{item.name}</CardTitle>
                    <CheckCircle2 className="text-brand-gold" size={20} />
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest">Why it works</span>
                    <p className="text-sm text-brand-greyDark/80 italic">{item.reason}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest">Properties</span>
                    <p className="text-xs text-brand-greyDark/60">{item.properties}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest">Applications</span>
                    <p className="text-xs text-brand-greyDark/60">{item.applications}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}