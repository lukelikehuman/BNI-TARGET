/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Calculator, Target, TrendingUp, Users, Calendar, ArrowRight, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  // Inputs
  const [revenueGoal, setRevenueGoal] = useState<number>(500000);
  const [avgDealAmount, setAvgDealAmount] = useState<number>(10000);
  const [closingRate, setClosingRate] = useState<number>(70);
  const referralsPerOneToOne = 1.5; // 固定為 1.5
  const [weeksInTerm, setWeeksInTerm] = useState<number>(24);

  // Calculations
  const results = useMemo(() => {
    const closedReferralsNeeded = revenueGoal / (avgDealAmount || 1);
    const totalReferralsNeeded = closedReferralsNeeded / (closingRate / 100 || 0.01);
    const totalOneToOnesNeeded = totalReferralsNeeded / referralsPerOneToOne;
    const weeklyOneToOnes = totalOneToOnesNeeded / (weeksInTerm || 1);

    return {
      closedReferralsNeeded: closedReferralsNeeded.toFixed(1),
      totalReferralsNeeded: totalReferralsNeeded.toFixed(1),
      totalOneToOnesNeeded: totalOneToOnesNeeded.toFixed(1),
      weeklyOneToOnes: weeklyOneToOnes.toFixed(2),
    };
  }, [revenueGoal, avgDealAmount, closingRate, weeksInTerm]);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 pb-20">
      {/* Header */}
      <header className="bg-[#CF142B] text-white py-8 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <Calculator className="w-8 h-8 text-[#CF142B]" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">我的 BNI 目標</h1>
          </div>
          <div className="text-sm font-medium opacity-90 bg-white/10 px-4 py-2 rounded-full border border-white/20">
            成長協調員說明工具
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-8 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Input Section */}
          <section className="lg:col-span-2 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 space-y-6"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2 border-b border-stone-100 pb-3">
                <Target className="w-5 h-5 text-[#CF142B]" />
                設定目標參數
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">業務目標金額 (元)</label>
                  <input
                    type="number"
                    value={revenueGoal}
                    onChange={(e) => setRevenueGoal(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#CF142B] focus:border-transparent transition-all outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">平均客單價 (元)</label>
                  <input
                    type="number"
                    value={avgDealAmount}
                    onChange={(e) => setAvgDealAmount(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#CF142B] focus:border-transparent transition-all outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">成交率 (%)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={closingRate}
                      onChange={(e) => setClosingRate(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-[#CF142B] focus:border-transparent transition-all outline-none font-mono"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400">%</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 flex items-center gap-3">
                    <Info className="w-5 h-5 text-[#CF142B] shrink-0" />
                    <p className="text-xs text-stone-500 leading-relaxed">
                      依據 BNI 大數據，系統已固定每次 1-2-1 產生引薦單數為 <span className="font-bold text-[#CF142B]">1.5</span> 張。
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Results Section */}
          <section className="lg:col-span-3 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-md border border-stone-200 overflow-hidden"
            >
              <div className="bg-stone-900 text-white px-6 py-4 flex justify-between items-center">
                <h2 className="font-semibold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#CF142B]" />
                  計算結果分析
                </h2>
                <span className="text-xs text-stone-400 uppercase tracking-widest">Term: 6 Months</span>
              </div>

              <div className="p-6 space-y-8">
                {/* Step 1: Revenue Goal */}
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-50 p-3 rounded-xl shrink-0">
                    <ArrowRight className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-stone-500 font-medium uppercase tracking-wide mb-1">業務目標</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-stone-900">${revenueGoal.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-stone-600 mt-1">成交引薦單需求：<span className="font-bold text-emerald-600">{results.closedReferralsNeeded}</span> 張</p>
                  </div>
                </div>

                {/* Step 2: Referral Goal */}
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-xl shrink-0">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-stone-500 font-medium uppercase tracking-wide mb-1">引薦單需求量</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-blue-600">{results.totalReferralsNeeded}</span>
                      <span className="text-stone-500">張</span>
                    </div>
                    <p className="text-sm text-stone-600 mt-1">考慮成交率 {closingRate}% 的浮動數據</p>
                  </div>
                </div>

                {/* Step 3: 1-2-1 Goal */}
                <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-bold text-stone-400 uppercase tracking-tighter flex items-center gap-1 mb-2">
                        <Calendar className="w-3 h-3" /> 本會期 1-2-1 總需求
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#CF142B]">{results.totalOneToOnesNeeded}</span>
                        <span className="text-sm font-bold text-stone-500">次 / 會期</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-200">
                      <p className="text-xs font-bold text-stone-400 uppercase tracking-tighter flex items-center gap-1 mb-2">
                        <Calendar className="w-3 h-3" /> 每週建議行動量
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#CF142B]">{results.weeklyOneToOnes}</span>
                        <span className="text-sm font-bold text-stone-500">次 / 週</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      {/* Background Accent */}
      <div className="fixed bottom-0 right-0 w-64 h-64 bg-[#CF142B]/5 rounded-full -mb-32 -mr-32 blur-3xl pointer-events-none" />
      <div className="fixed top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full -mt-32 -ml-32 blur-3xl pointer-events-none" />
    </div>
  );
}
