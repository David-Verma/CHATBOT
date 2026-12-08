import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SubscriptionService } from '../../services/subscriptionService';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import {
  Check,
  Sparkles,
  AlertTriangle,
  Mail,
  Info,
} from 'lucide-react';

export const PricingPage = () => {
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlanModal, setSelectedPlanModal] = useState(null);
  const [isDowngrading, setIsDowngrading] = useState(false);
  const [downgradeError, setDowngradeError] = useState('');
  const [downgradeSuccess, setDowngradeSuccess] = useState(false);

  const currentPlanId = user?.plan || 'free';

  const plans = [
    {
      id: 'free',
      name: 'Starter Free',
      tagline: 'Ideal for casual exploration & workspace testing.',
      priceMonthly: 0,
      priceYearly: 0,
      features: [
        '20 AI messages per day',
        '50,000 monthly AI token allowance',
        'Groq & Gemini model inference',
        'Automatic provider fallback',
        'Up to 10MB document storage & extraction',
        '20 AI memory slots',
        'Persistent conversations & search',
      ],
      isPopular: false,
      buttonText: currentPlanId === 'free' ? 'Current Plan' : 'Downgrade to Free',
      buttonVariant: currentPlanId === 'free' ? 'secondary' : 'ghost',
      isDisabled: currentPlanId === 'free',
    },
    {
      id: 'pro',
      name: 'NEXA Pro',
      tagline: 'For engineers, researchers, and power users.',
      priceMonthly: 20,
      priceYearly: 16,
      features: [
        '1,000 AI messages per month',
        '2,000,000 monthly AI token allowance',
        'Groq, Gemini & Mistral model access',
        'Persistent Long-Term AI Memory (100 slots)',
        '1 GB document & file synthesis storage',
        'Export conversations & custom system instructions',
        'Priority low-latency server queue',
      ],
      isPopular: true,
      buttonText: currentPlanId === 'pro' ? 'Current Plan' : 'Upgrade to Pro',
      buttonVariant: 'primary',
      isDisabled: currentPlanId === 'pro',
    },
    {
      id: 'business',
      name: 'Team & Enterprise',
      tagline: 'Dedicated compute, compliance & admin control.',
      priceMonthly: 60,
      priceYearly: 48,
      features: [
        'Everything in NEXA Pro',
        'High message & token throughput limits',
        'Centralized Admin Billing & Audit Logs',
        'Custom Team System Instructions',
        '99.9% Uptime SLA Guarantee',
        'Dedicated Priority Support',
      ],
      isPopular: false,
      buttonText: currentPlanId === 'enterprise' ? 'Current Plan' : 'Contact Sales',
      buttonVariant: 'secondary',
      isDisabled: currentPlanId === 'enterprise',
    },
  ];

  const handleSelectPlan = (plan) => {
    if (plan.id === currentPlanId) return;

    if (plan.id === 'pro') {
      setSelectedPlanModal('pro-unconfigured');
    } else if (plan.id === 'free') {
      setDowngradeError('');
      setDowngradeSuccess(false);
      setSelectedPlanModal('downgrade-confirm');
    } else if (plan.id === 'business') {
      setSelectedPlanModal('contact-sales');
    }
  };

  const handleConfirmDowngrade = async () => {
    setIsDowngrading(true);
    setDowngradeError('');
    try {
      const res = await SubscriptionService.changePlan('free');
      if (res?.user) {
        await refreshUser();
        setDowngradeSuccess(true);
        showToast('Plan updated to Starter Free', 'info');
        setTimeout(() => {
          setSelectedPlanModal(null);
          setDowngradeSuccess(false);
        }, 1200);
      }
    } catch (err) {
      setDowngradeError(err.message || 'Failed to process plan downgrade.');
      showToast('Downgrade failed', 'error');
    } finally {
      setIsDowngrading(false);
    }
  };

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto space-y-12 animate-fadeIn select-none">
      {/* Title & Billing Toggle */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <Badge variant="cyan" icon={Sparkles}>
          Transparent Pricing
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold nexa-text-primary tracking-tight">
          Supercharge your <span className="text-indigo-500">Intelligence</span>.
        </h1>
        <p className="text-xs sm:text-sm nexa-text-muted">
          Choose the plan that matches your workspace requirements. Account plan state is saved directly to your authenticated account.
        </p>

        {/* Toggle Billing Period */}
        <div className="pt-2 flex items-center justify-center gap-3">
          <span className={`text-xs font-semibold ${!isYearly ? 'nexa-text-primary' : 'nexa-text-muted'}`}>
            Monthly Billing
          </span>
          <button
            type="button"
            onClick={() => setIsYearly(!isYearly)}
            className="w-12 h-6 rounded-full nexa-surface p-1 border nexa-border relative transition-colors focus:outline-none cursor-pointer"
          >
            <div
              className={`w-4 h-4 rounded-full bg-indigo-500 shadow-glow-sm transition-transform ${
                isYearly ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-xs font-semibold flex items-center gap-1.5 ${isYearly ? 'nexa-text-primary' : 'nexa-text-muted'}`}>
            Annual Billing
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const price = isYearly ? plan.priceYearly : plan.priceMonthly;
          const isCurrent = currentPlanId === plan.id;

          return (
            <div
              key={plan.id}
              className={`p-8 rounded-3xl relative flex flex-col justify-between transition-all duration-300 ${
                plan.isPopular
                  ? 'nexa-surface border-2 border-indigo-500/60 shadow-xl scale-[1.02]'
                  : 'nexa-surface border nexa-border hover:border-neutral-400 dark:hover:border-neutral-600'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold shadow-glow-sm uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold nexa-text-primary">{plan.name}</h3>
                    {isCurrent && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs nexa-text-muted">{plan.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold nexa-text-primary font-mono">${price}</span>
                  <span className="text-xs nexa-text-muted font-mono">/ month</span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-xs font-semibold nexa-text-secondary uppercase tracking-wider">
                    Included Features:
                  </div>
                  <ul className="space-y-2.5 text-xs nexa-text-secondary">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Button
                  variant={plan.buttonVariant}
                  size="lg"
                  className="w-full"
                  disabled={plan.isDisabled}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {isCurrent ? 'Current Plan' : plan.buttonText}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal 1: Payment Checkout Unconfigured */}
      {selectedPlanModal === 'pro-unconfigured' && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedPlanModal(null)}
          title="Checkout Setup Notice"
          description="Subscription payment processing information."
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-500 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold">Online Checkout Not Configured</div>
                <div>
                  Online payment processing is currently not active in this development environment.
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl nexa-surface-elevated border nexa-border text-xs nexa-text-secondary space-y-2">
              <div className="flex items-center gap-2 font-semibold nexa-text-primary">
                <Info className="w-4 h-4 text-indigo-400" />
                <span>Account Notice</span>
              </div>
              <p>
                Your account remains securely on the <strong className="nexa-text-primary">Starter Free</strong> tier. No charges were made.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setSelectedPlanModal(null)}
              >
                Understood
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal 2: Downgrade Confirmation */}
      {selectedPlanModal === 'downgrade-confirm' && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedPlanModal(null)}
          title="Confirm Downgrade to Free Tier"
          description="Your account subscription will be updated."
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-500 space-y-2">
              <div className="font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span>Resource Cap Notice</span>
              </div>
              <p>
                Moving back to the Free Tier will apply standard monthly rate caps.
              </p>
            </div>

            {downgradeError && (
              <p className="text-xs text-rose-500 font-semibold">{downgradeError}</p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="ghost"
                size="md"
                onClick={() => setSelectedPlanModal(null)}
                disabled={isDowngrading}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="md"
                isLoading={isDowngrading}
                onClick={handleConfirmDowngrade}
              >
                Confirm Downgrade
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal 3: Contact Sales */}
      {selectedPlanModal === 'contact-sales' && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedPlanModal(null)}
          title="Team & Enterprise Licensing"
          description="Contact custom solutions team for enterprise deployment."
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 space-y-2">
              <div className="font-bold flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Enterprise Custom Quote</span>
              </div>
              <p>
                To discuss team seats, SLA guarantees, or custom provider throughput, reach out to our enterprise team.
              </p>
            </div>

            <div className="p-4 rounded-xl nexa-surface-elevated border nexa-border text-xs nexa-text-secondary space-y-1">
              <div className="text-[11px] nexa-text-muted uppercase font-mono">Support Contact</div>
              <div className="nexa-text-primary font-mono font-bold">support@nexa-ai.internal</div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setSelectedPlanModal(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
