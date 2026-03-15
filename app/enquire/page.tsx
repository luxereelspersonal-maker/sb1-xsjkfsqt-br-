'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { SectionBackground } from '@/components/section-background';
import { Toaster } from 'sonner';

const enquirySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  message: z.string().min(1, 'Message is required'),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

export default function EnquirePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        toast.error(result.error || `Server error: ${response.status}`);
        setIsLoading(false);
        return;
      }

      const result = await response.json();

      if (!result.success) {
        toast.error(result.error || 'Failed to submit enquiry');
        setIsLoading(false);
        return;
      }

      toast.success('Enquiry submitted successfully');
      setShowSuccess(true);
      reset();

      setTimeout(() => {
        router.push('/');
      }, 2000);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Failed to submit enquiry';
      console.error('Error submitting form:', error);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePricingClick = () => {
    // Pricing modal logic if needed on this page
  };

  return (
    <main className="bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-white min-h-screen flex flex-col">
      <Header onPricingClick={handlePricingClick} />

      <div className="flex-grow pt-24">
        <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900">
          <SectionBackground />
          <div className="max-w-2xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-white">
                Get in Touch
              </h1>
              <p className="text-gray-300 text-lg">
                Send us a message and we'll get back to you as soon as possible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 sm:p-12"
            >
              {showSuccess ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-cyan-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Thanks for reaching out!
                  </h3>
                  <p className="text-gray-300">
                    We'll review your message and get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-gray-300">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        {...register('name')}
                        placeholder="John Doe"
                        className="bg-gray-900 border-gray-700 text-white mt-2"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-300">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        {...register('email')}
                        type="email"
                        placeholder="john@example.com"
                        className="bg-gray-900 border-gray-700 text-white mt-2"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-gray-300">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      {...register('phone')}
                      placeholder="+1 (555) 000-0000"
                      className="bg-gray-900 border-gray-700 text-white mt-2"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-gray-300">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      {...register('message')}
                      placeholder="Tell us about your project, needs, or any questions you have..."
                      className="bg-gray-900 border-gray-700 text-white mt-2 min-h-32"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-6 text-lg transition-colors"
                  >
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </div>

      <Footer onPricingClick={handlePricingClick} />
      <Toaster position="bottom-right" theme="dark" />
    </main>
  );
}
