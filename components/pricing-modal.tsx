'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const PricingModal = ({ isOpen, onClose, onSuccess }: PricingModalProps) => {
  const handleEnquireClick = () => {
    onClose();
    onSuccess();
    const enquireSection = document.getElementById('enquire');
    if (enquireSection) {
      setTimeout(() => {
        enquireSection.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black border border-gray-800 max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">
            Get Verified Pricing
          </DialogTitle>
        </DialogHeader>

        <div className="py-8 text-center space-y-6">
          <div>
            <p className="text-gray-300 text-lg mb-4">
              To receive verified pricing and exclusive discounts from our CEO, please submit your enquiry below.
            </p>
            <p className="text-gray-400 text-sm">
              We'll review your information and send you personalized pricing within 24 hours.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleEnquireClick}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-4 sm:py-6 min-h-14 sm:min-h-auto"
            >
              Submit Enquiry & Get Pricing
            </Button>
            <button
              onClick={onClose}
              className="w-full text-gray-400 hover:text-white transition-colors py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PricingModal;
