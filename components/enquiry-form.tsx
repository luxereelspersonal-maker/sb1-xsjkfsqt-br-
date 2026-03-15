'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { SectionBackground } from '@/components/section-background';
import { AVAILABLE_SERVICES, SERVICE_LABELS } from '@/lib/types';

const enquirySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  business: z.string().optional(),
  city: z.string().optional(),
  interests: z.array(z.string()).optional(),
  message: z.string().optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

const interests = AVAILABLE_SERVICES.map(service => ({
  id: service,
  label: SERVICE_LABELS[service],
}));

const EnquiryForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const selectedInterests = watch('interests');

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
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Failed to submit enquiry';
      console.error('Error submitting form:', error);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="enquire" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <SectionBackground />
      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Enquire Now
          </h2>
          <p className="text-gray-300 text-lg">
            Tell us about your business and let's discuss how we can help you grow.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8"
        >
          {showSuccess ? (
            <div className="text-center py-12">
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
                Thanks for your message!
              </h3>
              <p className="text-gray-300 mb-6">
                We will reach out to you as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300">Name *</Label>
                  <Input
                    {...register('name')}
                    placeholder="John Doe"
                    className="bg-gray-900 border-gray-700 text-white mt-1"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Label className="text-gray-300">Email *</Label>
                  <Input
                    {...register('email')}
                    type="email"
                    placeholder="john@example.com"
                    className="bg-gray-900 border-gray-700 text-white mt-1"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300">Phone</Label>
                  <Input
                    {...register('phone')}
                    placeholder="+1 (555) 000-0000"
                    className="bg-gray-900 border-gray-700 text-white mt-1"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Business Name *</Label>
                  <Input
                    {...register('business')}
                    placeholder="Acme Corp"
                    className="bg-gray-900 border-gray-700 text-white mt-1"
                  />
                  {errors.business && (
                    <p className="text-red-500 text-sm mt-1">{errors.business.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label className="text-gray-300">City *</Label>
                <Input
                  {...register('city')}
                  placeholder="New York"
                  className="bg-gray-900 border-gray-700 text-white mt-1"
                />
                {errors.city && (
                  <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
                )}
              </div>

              <div>
                <Label className="text-gray-300 mb-4 block">
                  What are you interested in? *
                </Label>
                <div className="space-y-3">
                  {interests.map((interest) => (
                    <div key={interest.id} className="flex items-center gap-3">
                      <Checkbox
                        id={interest.id}
                        checked={selectedInterests?.includes(interest.id) || false}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setValue('interests', [...(selectedInterests || []), interest.id]);
                          } else {
                            setValue(
                              'interests',
                              selectedInterests?.filter((i) => i !== interest.id) || []
                            );
                          }
                        }}
                        className="border-gray-600"
                      />
                      <Label
                        htmlFor={interest.id}
                        className="text-gray-300 cursor-pointer"
                      >
                        {interest.label}
                      </Label>
                    </div>
                  ))}
                </div>
                {errors.interests && (
                  <p className="text-red-500 text-sm mt-2">{errors.interests.message}</p>
                )}
              </div>

              <div>
                <Label className="text-gray-300">Message</Label>
                <Textarea
                  {...register('message')}
                  placeholder="Tell us more about your business and goals..."
                  className="bg-gray-900 border-gray-700 text-white mt-1 min-h-24"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-4 sm:py-6 min-h-14 sm:min-h-auto"
              >
                {isLoading ? 'Submitting...' : 'Submit Enquiry'}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default EnquiryForm;
