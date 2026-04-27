import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { CreditCard, Check, Shield, ArrowRight } from 'lucide-react';

export function Payment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium'>('basic');

  const percentage = searchParams.get('percentage');
  const pillar1 = searchParams.get('pillar1');
  const pillar2 = searchParams.get('pillar2');
  const pillar3 = searchParams.get('pillar3');
  const pillar4 = searchParams.get('pillar4');
  const pillar5 = searchParams.get('pillar5');

  const plans = {
    basic: {
      name: 'Basic Report',
      price: 9.99,
      features: [
        'View your complete score breakdown',
        'Access to detailed results',
        'Score by pillar analysis',
      ],
    },
    premium: {
      name: 'Premium Report + Consultation',
      price: 29.99,
      features: [
        'Everything in Basic Report',
        'Personalized recommendations',
        '30-minute consultation call',
        'Action plan template',
        'Priority email support',
      ],
    },
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      navigate(
        `/results?percentage=${percentage}&` +
        `pillar1=${pillar1}&` +
        `pillar2=${pillar2}&` +
        `pillar3=${pillar3}&` +
        `pillar4=${pillar4}&` +
        `pillar5=${pillar5}`
      );
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <CreditCard className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Unlock Your Results</h1>
          <p className="text-xl text-gray-600">
            Choose a plan to access your Capital Readiness Score
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card
            className={`p-8 cursor-pointer transition-all ${
              selectedPlan === 'basic'
                ? 'border-2 border-blue-600 shadow-lg'
                : 'border hover:border-blue-300'
            }`}
            onClick={() => setSelectedPlan('basic')}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{plans.basic.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${plans.basic.price}</span>
                </div>
              </div>
              {selectedPlan === 'basic' && (
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            <ul className="space-y-3">
              {plans.basic.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            className={`p-8 cursor-pointer transition-all relative ${
              selectedPlan === 'premium'
                ? 'border-2 border-purple-600 shadow-lg'
                : 'border hover:border-purple-300'
            }`}
            onClick={() => setSelectedPlan('premium')}
          >
            <div className="absolute -top-3 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Most Popular
            </div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{plans.premium.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${plans.premium.price}</span>
                </div>
              </div>
              {selectedPlan === 'premium' && (
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            <ul className="space-y-3">
              {plans.premium.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Payment Details</h2>

          <div className="space-y-4 mb-6">
            <div>
              <Label htmlFor="coupon">Coupon Code (Optional)</Label>
              <Input
                id="coupon"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="mt-2"
              />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700">Selected Plan:</span>
                <span className="font-semibold">
                  {selectedPlan === 'basic' ? plans.basic.name : plans.premium.name}
                </span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span className="text-blue-600">
                  ${selectedPlan === 'basic' ? plans.basic.price : plans.premium.price}
                </span>
              </div>
            </div>
          </div>

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            size="lg"
            className="w-full text-lg"
          >
            {isProcessing ? (
              'Processing...'
            ) : (
              <>
                Continue to Payment
                <ArrowRight className="ml-2 w-5 h-5" />
              </>
            )}
          </Button>

          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-600">
            <Shield className="w-4 h-4" />
            <span>Secure payment powered by Stripe</span>
          </div>
        </Card>

        <div className="text-center mt-8 text-sm text-gray-600">
          <p>Need help? Contact us at support@capitalreadiness.com</p>
        </div>
      </div>
    </div>
  );
}
