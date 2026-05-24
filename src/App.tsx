/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Globe, Coins, ShieldCheck, Heart, User, Award, ArrowUpRight, MessageSquare, Briefcase, Sparkles } from 'lucide-react';

import { 
  Language, 
  UserProfileMode, 
  Product, 
  CrowdfundingProject, 
  DeliveryTask, 
  ImpactStats, 
  TRANSLATIONS, 
  INITIAL_PRODUCTS, 
  INITIAL_PROJECTS, 
  INITIAL_DELIVERIES, 
  INITIAL_IMPACT 
} from './types';

import BuyersMarket from './components/BuyersMarket';
import SellersHub from './components/SellersHub';
import InvestHub from './components/InvestHub';
import LogisticsHub from './components/LogisticsHub';
import ImpactHub from './components/ImpactHub';
import AIChatAdvisor from './components/AIChatAdvisor';

export default function App() {
  // Localization state
  const [language, setLanguage] = useState<Language>('fr');

  // Interactive user profile state
  const [userProfile, setUserProfile] = useState<UserProfileMode>('buyer');

  // Currently active main menu Tab
  const [activeTab, setActiveTab] = useState<'market' | 'seller' | 'invest' | 'logistics' | 'impact'>('market');

  // State synchronized across views
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [projects, setProjects] = useState<CrowdfundingProject[]>(INITIAL_PROJECTS);
  const [deliveries, setDeliveries] = useState<DeliveryTask[]>(INITIAL_DELIVERIES);
  const [impactStats, setImpactStats] = useState<ImpactStats>(INITIAL_IMPACT);

  // Gamification states
  const [userPoints, setUserPoints] = useState<number>(1250); 
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(['badgeAmiDeLaTerre', 'badgeFirstSale']);

  // Sync Tab based on Selected Role to optimize navigation
  const autoSwitchTabOnRoleChange = (role: UserProfileMode) => {
    setUserProfile(role);
    if (role === 'buyer') {
      setActiveTab('market');
    } else if (role === 'seller') {
      setActiveTab('seller');
    } else if (role === 'investor') {
      setActiveTab('invest');
    }
  };

  // Transaction sync handles adding purchases, incrementing points & impact indexes
  const handleAddTransaction = (amountXOF: number, pointsToAdd: number) => {
    setUserPoints(prev => prev + pointsToAdd);
    
    // Increment statistical indexes
    setImpactStats(prev => ({
      ...prev,
      jobsSustained: prev.jobsSustained + 2,
      co2SavedKg: prev.co2SavedKg + Math.floor(amountXOF * 0.005),
      loansDisbursedXOF: prev.loansDisbursedXOF + Math.floor(amountXOF * 0.1)
    }));

    // Trigger simulation delivery task addition
    const newTaskId = `dlv-custom-${Date.now()}`;
    const newDelivery: DeliveryTask = {
      id: newTaskId,
      orderId: `CMD-${Math.floor(Math.random() * 8999 + 1000)}`,
      destination: 'Quartier Point E, Dakar',
      distanceKm: Number((Math.random() * 6 + 1.5).toFixed(1)),
      deliveryFeeXOF: Math.floor(amountXOF * 0.08 + 800),
      status: 'pending',
      progress: 0,
      startX: 30,
      startY: 40,
      endX: Math.floor(Math.random() * 50 + 20),
      endY: Math.floor(Math.random() * 50 + 25),
      currentX: 30,
      currentY: 40,
      recipientName: 'Kabiné Sylla',
      recipientPhone: '+221 78 456 12 90'
    };

    setDeliveries(prev => [newDelivery, ...prev]);
  };

  // Invest event synced into projects targets
  const handleInvestProject = (projectId: string, amountXOF: number) => {
    setProjects(prev => prev.map(proj => {
      if (proj.id === projectId) {
        const nextRaised = proj.raisedXOF + amountXOF;
        return {
          ...proj,
          raisedXOF: nextRaised,
          investorsCount: proj.investorsCount + 1,
          status: nextRaised >= proj.targetXOF ? 'completed' : 'funding'
        };
      }
      return proj;
    }));

    // Award bonus solidarity loyalty points for investing (10% of invest volume)
    const pointsAwarded = Math.floor(amountXOF * 0.1);
    setUserPoints(prev => prev + pointsAwarded);

    // Sync impact stats
    setImpactStats(prev => ({
      ...prev,
      loansDisbursedXOF: prev.loansDisbursedXOF + amountXOF
    }));
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    // Award 50 points for adding product for promotion
    setUserPoints(prev => prev + 50);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleRedeemPoints = (pointsCost: number): boolean => {
    if (userPoints >= pointsCost) {
      setUserPoints(prev => prev - pointsCost);
      return true;
    }
    return false;
  };

  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-safari-beige-50 pb-16 font-sans antialiased text-gray-800">
      
      {/* Dynamic Earth-Terre African Pattern Motif Strip across header */}
      <div className="h-2 w-full bg-[repeating-linear-gradient(90deg,#C25E2D,#C25E2D_40px,#2C6E49_40px,#2C6E49_80px,#fefae0_80px,#fefae0_120px)] border-b border-terra-600/10"></div>

      {/* Primary Navigation & Control Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-safari-beige-200 shadow-3xs py-3.5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Brand Logo Identity */}
          <div className="flex items-center justify-between md:justify-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-terra-600 to-safari-green-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md select-none">
                A
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-gray-900 flex items-center gap-1.5">
                  {t.appName}
                  <Sparkles className="w-4.5 h-4.5 text-terra-500 fill-terra-500 animate-pulse" />
                </h1>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider hidden sm:block">
                  {t.appSlogan}
                </p>
              </div>
            </div>

            {/* Language Selection controls */}
            <div className="flex items-center gap-1 bg-safari-beige-100/50 p-1 rounded-xl border border-safari-beige-200">
              <Globe className="w-3.5 h-3.5 text-gray-400 ml-1.5" />
              {(['fr', 'en', 'sw'] as Language[]).map(lang => (
                <button
                  key={lang}
                  id={`lang-sel-${lang}`}
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                    language === lang
                      ? 'bg-terra-600 text-white shadow-3xs'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-safari-beige-100'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Upper Right Menu - Gamified Balance & Profile Selector */}
          <div className="flex flex-wrap items-center gap-3.5 justify-end">
            
            {/* Real-time points display */}
            <div className="flex items-center gap-2 bg-yellow-50/70 border border-yellow-200/60 px-3.5 py-1.5 rounded-xl text-yellow-800">
              <Award className="w-4 h-4 text-yellow-500 fill-yellow-200" />
              <div className="text-left leading-none">
                <p className="text-[9px] font-bold text-yellow-600 uppercase">Points Baraka</p>
                <p className="text-xs font-black tracking-tight">{userPoints.toLocaleString('fr-FR')} pts</p>
              </div>
            </div>

            {/* Profile Selection - Interactive Roles */}
            <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200">
              {(['buyer', 'seller', 'investor'] as UserProfileMode[]).map(role => {
                const isSel = userProfile === role;
                const label = role === 'buyer' ? t.roleBuyer : role === 'seller' ? t.roleSeller : t.roleInvestor;
                return (
                  <button
                    key={role}
                    id={`profile-btn-${role}`}
                    onClick={() => autoSwitchTabOnRoleChange(role)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1 cursor-pointer ${
                      isSel
                        ? 'bg-white text-gray-900 shadow-3xs font-black'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    {label}
                  </button>
                );
              })}
            </div>

          </div>

        </div>
      </header>

      {/* Main Container Chassis */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        
        {/* Main Sections Navigation Tab Row */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-4 border-b border-safari-beige-200 mb-6">
          <button
            id="tab-btn-market"
            onClick={() => setActiveTab('market')}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'market'
                ? 'bg-terra-600 text-white shadow font-black'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            🛒 {t.navMarket}
          </button>

          <button
            id="tab-btn-seller"
            onClick={() => setActiveTab('seller')}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'seller'
                ? 'bg-terra-600 text-white shadow font-black'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            🌾 {t.navSellerHub}
          </button>

          <button
            id="tab-btn-invest"
            onClick={() => setActiveTab('invest')}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'invest'
                ? 'bg-terra-600 text-white shadow font-black'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            🌳 {t.navInvest}
          </button>

          <button
            id="tab-btn-logistics"
            onClick={() => setActiveTab('logistics')}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'logistics'
                ? 'bg-terra-600 text-white shadow font-black'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            🏍️ {t.navLogistics}
          </button>

          <button
            id="tab-btn-impact"
            onClick={() => setActiveTab('impact')}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'impact'
                ? 'bg-terra-600 text-white shadow font-black'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            🌱 {t.navImpact}
          </button>
        </div>

        {/* Dynamic Display Router based on navigation states */}
        <div className="space-y-6">
          {activeTab === 'market' && (
            <BuyersMarket
              language={language}
              products={products}
              onAddTransaction={handleAddTransaction}
              userPoints={userPoints}
            />
          )}

          {activeTab === 'seller' && (
            <SellersHub
              language={language}
              products={products}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}

          {activeTab === 'invest' && (
            <InvestHub
              language={language}
              projects={projects}
              onInvestProject={handleInvestProject}
            />
          )}

          {activeTab === 'logistics' && (
            <LogisticsHub
              language={language}
              tasks={deliveries}
              onUpdateTask={setDeliveries}
            />
          )}

          {activeTab === 'impact' && (
            <ImpactHub
              language={language}
              stats={impactStats}
              userPoints={userPoints}
              unlockedBadges={unlockedBadges}
              onRedeemPoints={handleRedeemPoints}
            />
          )}
        </div>

      </main>

      {/* Persistent Floating Trilingual AI Chatbot Assistant */}
      <AIChatAdvisor language={language} />

    </div>
  );
}
