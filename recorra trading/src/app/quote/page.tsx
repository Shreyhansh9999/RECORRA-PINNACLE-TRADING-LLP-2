'use client';

import React, {useState} from 'react';
import {analyzeQuoteRequest, type AnalyzeQuoteRequestOutput} from '@/ai/flows/analyze-quote-request-flow';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {Label} from '@/components/ui/label';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Loader2, CheckCircle2, AlertCircle} from 'lucide-react';
import {useToast} from '@/hooks/use-toast';

export default function QuotePage() {
  const {toast} = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    material: '',
    quantity: '',
    location: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Analyze with AI first
      const analysis = await analyzeQuoteRequest(formData);
      console.log('AI Analysis:', analysis);
      
      // Simulate submission success
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitted(true);
      toast({
        title: "Request Received",
        description: `Thank you ${formData.name}. Our partners will contact you within 15 minutes.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to process request. Please try again or WhatsApp us directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center bg-white px-6">
        <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="mx-auto w-24 h-24 bg-brand-gold rounded-full flex items-center justify-center text-black shadow-2xl">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-4xl font-headline font-bold text-brand-greyDark">Request Sent!</h2>
          <p className="text-brand-greyDark/60 leading-relaxed">
            Your industrial requirements are being analyzed by our logistics team. We typically respond to new quotes within 10–15 minutes during business hours.
          </p>
          <Button onClick={() => setSubmitted(false)} className="w-full bg-brand-gold hover:bg-brand-goldDark text-black h-16 rounded-none font-bold">
            SEND ANOTHER REQUEST
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/3 space-y-8">
          <h3 className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm">Quote Center</h3>
          <h1 className="text-5xl font-headline font-bold text-brand-greyDark">Precision Pricing.</h1>
          <p className="text-brand-greyDark/60 leading-relaxed text-lg">
            Complete the form to receive a detailed breakdown of costs, delivery timelines, and logistics compliance for your specific metal requirements.
          </p>
          <div className="space-y-6 pt-8">
            <div className="flex items-center space-x-4 p-4 border border-black/5 bg-brand-gold/5">
              <AlertCircle className="text-brand-gold" />
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">15-Min Response Guarantee</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-greyDark/40">Urgent Support</p>
              <p className="text-2xl font-headline text-brand-gold">+91 9133371000</p>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3">
          <form onSubmit={handleSubmit} className="bg-white border border-black/5 p-8 md:p-12 shadow-2xl space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Full Name</Label>
                <Input 
                  id="name" required className="rounded-none border-black/10 focus:border-brand-gold h-12" 
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Corporate Email</Label>
                <Input 
                  id="email" type="email" required className="rounded-none border-black/10 focus:border-brand-gold h-12" 
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Phone / WhatsApp</Label>
                <Input 
                  id="phone" required className="rounded-none border-black/10 focus:border-brand-gold h-12" 
                  value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="material" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Material Required</Label>
                <Select required onValueChange={v => setFormData({...formData, material: v})}>
                  <SelectTrigger className="rounded-none border-black/10 focus:border-brand-gold h-12">
                    <SelectValue placeholder="Select Metal Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="steel">Industrial Steel</SelectItem>
                    <SelectItem value="aluminum">Aluminum Alloy</SelectItem>
                    <SelectItem value="copper">High-Grade Copper</SelectItem>
                    <SelectItem value="scrap">Recycled Scrap</SelectItem>
                    <SelectItem value="other">Specialty / Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Quantity (e.g. 100 Tons)</Label>
                <Input 
                  id="quantity" required className="rounded-none border-black/10 focus:border-brand-gold h-12" 
                  value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Delivery Location</Label>
                <Input 
                  id="location" required className="rounded-none border-black/10 focus:border-brand-gold h-12" 
                  value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold text-brand-greyDark/40">Additional Project Details (Urgency, Specs, Deadlines)</Label>
              <Textarea 
                id="message" className="rounded-none border-black/10 focus:border-brand-gold min-h-[150px]" 
                value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-brand-gold hover:bg-brand-goldDark text-black h-16 rounded-none font-bold text-lg shadow-xl">
              {loading ? <><Loader2 className="mr-2 animate-spin" /> ANALYZING REQUEST...</> : 'SUBMIT QUOTE REQUEST'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
