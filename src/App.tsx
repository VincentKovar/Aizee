/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PhoneMissed, 
  TrendingDown, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Coins, 
  Zap, 
  ChevronRight,
  Building2,
  Scissors,
  Briefcase,
  Wrench,
  Home,
  Dumbbell,
  Info
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type BusinessType = {
  id: string;
  name: string;
  icon: React.ReactNode;
  avgMissedCalls: number;
  description: string;
};

const BUSINESS_TYPES: BusinessType[] = [
  { id: 'restaurant', name: 'Restaurant', icon: <Building2 className="w-5 h-5" />, avgMissedCalls: 35, description: 'Table bookings and takeaway orders' },
  { id: 'hair-salon', name: 'Hair & Beauty', icon: <Scissors className="w-5 h-5" />, avgMissedCalls: 28, description: 'Appointment bookings and inquiries' },
  { id: 'professional', name: 'Professional Services', icon: <Briefcase className="w-5 h-5" />, avgMissedCalls: 12, description: 'Legal, accounting, and consulting' },
  { id: 'trades', name: 'Trades (Plumber/Electrician)', icon: <Wrench className="w-5 h-5" />, avgMissedCalls: 45, description: 'Emergency call-outs and quotes' },
  { id: 'real-estate', name: 'Real Estate / Letting', icon: <Home className="w-5 h-5" />, avgMissedCalls: 55, description: 'Viewing requests and tenant inquiries' },
  { id: 'fitness', name: 'Fitness / Gym', icon: <Dumbbell className="w-5 h-5" />, avgMissedCalls: 22, description: 'Membership and class inquiries' },
];

const STATS = [
  { label: 'Won\'t call back', value: '85%', detail: 'of callers won\'t try again if unanswered' },
  { label: 'Call competitor', value: '74%', detail: 'will call another business immediately' },
  { label: 'No voicemail', value: '80%', detail: 'of customers refuse to leave a message' },
  { label: 'Expectation', value: '3 Rings', detail: 'is the maximum most customers will wait' },
];

export default function App() {
  const [step, setStep] = useState(1);
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessType | null>(null);
  const [avgSaleValue, setAvgSaleValue] = useState(50);
  const [customMissedCalls, setCustomMissedCalls] = useState<number | null>(null);

  const missedCalls = customMissedCalls ?? selectedBusiness?.avgMissedCalls ?? 0;
  
  // Calculation Logic
  // Assuming 25% of missed calls would have converted to a sale
  const monthlyLostRevenue = useMemo(() => {
    return missedCalls * 0.25 * avgSaleValue;
  }, [missedCalls, avgSaleValue]);

  // Assuming AI captures 90% of those missed calls
  const aiBenefit = useMemo(() => {
    return monthlyLostRevenue * 0.90;
  }, [monthlyLostRevenue]);

  const handleBusinessSelect = (business: BusinessType) => {
    setSelectedBusiness(business);
    setCustomMissedCalls(business.avgMissedCalls);
    setStep(2);
  };

  const [showMultilingualMsg, setShowMultilingualMsg] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] font-sans selection:bg-[#6366F1] selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#6366F1] rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#111827]">Aizee</span>
          </div>
          <a 
            href="https://app.aizee.ai/signup" 
            className="text-sm font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors"
          >
            Sign in
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            How much is a missed call <span className="text-[#6366F1]">costing you?</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Small businesses in London lose thousands every month to dropped calls. 
            Calculate your potential revenue recovery with Aizee AI.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Calculator Section */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#6366F1]/10 text-[#6366F1] flex items-center justify-center font-bold text-sm">1</div>
                        <h2 className="text-xl font-bold">Select your business type</h2>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {BUSINESS_TYPES.map((type) => (
                          <button
                            key={type.id}
                            onClick={() => handleBusinessSelect(type)}
                            className={cn(
                              "flex items-start gap-4 p-4 rounded-2xl border-2 text-left transition-all group",
                              selectedBusiness?.id === type.id 
                                ? "border-[#6366F1] bg-[#6366F1]/5" 
                                : "border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                            )}
                          >
                            <div className={cn(
                              "mt-1 p-2 rounded-xl transition-colors",
                              selectedBusiness?.id === type.id ? "bg-[#6366F1] text-white" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                            )}>
                              {type.icon}
                            </div>
                            <div>
                              <div className="font-bold text-gray-900">{type.name}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{type.description}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-8"
                    >
                      <button 
                        onClick={() => setStep(1)}
                        className="text-sm font-medium text-gray-500 hover:text-[#6366F1] flex items-center gap-1 transition-colors mb-4"
                      >
                        <ChevronRight className="w-4 h-4 rotate-180" />
                        Change business type
                      </button>

                      <div className="space-y-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#6366F1]/10 text-[#6366F1] flex items-center justify-center font-bold text-sm">2</div>
                          <h2 className="text-xl font-bold">Refine your numbers</h2>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-end">
                            <label className="text-sm font-bold text-gray-700">Average missed calls per month</label>
                            <div className="flex items-center gap-2">
                              <input 
                                type="number" 
                                value={missedCalls}
                                onChange={(e) => setCustomMissedCalls(Number(e.target.value))}
                                className="w-20 px-2 py-1 text-right font-bold border-b-2 border-[#6366F1] focus:outline-none bg-transparent"
                              />
                              <span className="text-xs text-gray-400 font-medium">calls</span>
                            </div>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="200" 
                            value={missedCalls}
                            onChange={(e) => setCustomMissedCalls(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
                          />
                          <p className="text-xs text-gray-400 italic">
                            * Based on industry data for {selectedBusiness?.name} in London.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-end">
                            <label className="text-sm font-bold text-gray-700">Average sale/transaction value</label>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold">£</span>
                              <input 
                                type="number" 
                                value={avgSaleValue}
                                onChange={(e) => setAvgSaleValue(Number(e.target.value))}
                                className="w-20 px-2 py-1 text-right font-bold border-b-2 border-[#6366F1] focus:outline-none bg-transparent"
                              />
                            </div>
                          </div>
                          <input 
                            type="range" 
                            min="10" 
                            max="5000" 
                            step="10"
                            value={avgSaleValue}
                            onChange={(e) => setAvgSaleValue(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
                          />
                        </div>
                      </div>

                      <div className="pt-4">
                        <button 
                          onClick={() => setStep(3)}
                          className="w-full bg-[#6366F1] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#4F46E5] transition-all flex items-center justify-center gap-2 group"
                        >
                          Calculate Impact
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-8"
                    >
                      <div className="text-center space-y-2">
                        <h2 className="text-2xl font-bold">Your Revenue Analysis</h2>
                        <p className="text-gray-500">Based on {missedCalls} missed calls at £{avgSaleValue} each.</p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div className="bg-red-50 border border-red-100 rounded-3xl p-6 relative overflow-hidden">
                          <div className="relative z-10">
                            <div className="flex items-center gap-2 text-red-600 mb-1">
                              <TrendingDown className="w-5 h-5" />
                              <span className="text-sm font-bold uppercase tracking-wider">Revenue Lost Monthly</span>
                            </div>
                            <div className="text-4xl font-black text-red-700">
                              £{monthlyLostRevenue.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                            </div>
                            <p className="text-xs text-red-600/80 mt-2 font-medium">
                              That's £{(monthlyLostRevenue * 12).toLocaleString()} per year walking away.
                            </p>
                          </div>
                          <PhoneMissed className="absolute -right-4 -bottom-4 w-32 h-32 text-red-600/5 rotate-12" />
                        </div>

                        <div className="bg-[#6366F1] rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-[#6366F1]/20">
                          <div className="relative z-10">
                            <div className="flex items-center gap-2 text-white/80 mb-1">
                              <Zap className="w-5 h-5 fill-white/20" />
                              <span className="text-sm font-bold uppercase tracking-wider">Recoverable with Aizee</span>
                            </div>
                            <div className="text-4xl font-black">
                              £{aiBenefit.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                            </div>
                            <p className="text-xs text-white/70 mt-2 font-medium">
                              Aizee answers 24/7, capturing 90% of missed opportunities.
                            </p>
                          </div>
                          <Coins className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 -rotate-12" />
                        </div>
                      </div>

                      <div className="pt-4 space-y-4">
                        <a 
                          href="https://app.aizee.ai/signup"
                          className="w-full bg-white text-[#6366F1] border-2 border-[#6366F1] py-4 rounded-2xl font-bold text-lg hover:bg-[#6366F1] hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                          Create Your First Free AI Voice Agent
                        </a>
                        <button 
                          onClick={() => setStep(2)}
                          className="w-full text-gray-500 font-bold text-sm hover:text-gray-700 transition-colors"
                        >
                          Adjust calculation parameters
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Stats & Info Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#6366F1]" />
                Why missed calls matter
              </h3>
              <div className="grid grid-cols-1 gap-6">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-2xl font-black text-[#6366F1] w-16 shrink-0">{stat.value}</div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">{stat.label}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{stat.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#6366F1] to-[#4F46E5] rounded-3xl p-8 text-white shadow-xl shadow-[#6366F1]/20">
              <h3 className="text-xl font-bold mb-4">Ready to stop the leak?</h3>
              <ul className="space-y-3 mb-8">
                {[
                  'Answer every call, 24/7',
                  'Book appointments automatically',
                  'Qualify leads before you talk',
                  'Multilingual support included'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-white/60" />
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href="https://app.aizee.ai/signup"
                className="block w-full bg-white text-[#6366F1] py-4 rounded-2xl font-bold text-center hover:bg-gray-50 transition-colors shadow-lg"
              >
                Start Free Trial
              </a>
              <p className="text-[10px] text-center mt-4 text-white/60 font-medium uppercase tracking-widest">
                No credit card required • Setup in 5 mins
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative">
                <button 
                  onClick={() => setShowMultilingualMsg(!showMultilingualMsg)}
                  className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:border-[#6366F1]/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg text-gray-400 group-hover:text-[#6366F1] transition-colors">
                      <Zap className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-gray-700">Multilingual Assistant Calculator</span>
                  </div>
                  <ChevronRight className={cn("w-4 h-4 text-gray-300 group-hover:text-[#6366F1] transition-all", showMultilingualMsg ? "rotate-90" : "group-hover:translate-x-1")} />
                </button>
                <AnimatePresence>
                  {showMultilingualMsg && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 bg-gray-50 rounded-b-2xl border-x border-b border-gray-100 text-xs text-gray-600 font-medium">
                        Coming soon! Our AI already supports 50+ languages including Spanish, French, and Mandarin.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700 leading-relaxed">
                  <strong>Did you know?</strong> 60% of UK customers expect a business to answer within 3 rings. If you're busy with a client, you're likely losing that lead to a competitor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-12">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-6 h-6 bg-gray-900 rounded flex items-center justify-center">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Aizee</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Contact Support</a>
          </div>
          <p className="text-xs text-gray-400">© 2026 Aizee AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
