/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, Zap, Heart, Check, Trash2, ArrowRight, ShieldCheck, TreePine, GraduationCap, Percent, BadgeX } from 'lucide-react';
import { ImpactStats, Language, TRANSLATIONS } from '../types';

interface ImpactHubProps {
  language: Language;
  stats: ImpactStats;
  userPoints: number;
  unlockedBadges: string[];
  onRedeemPoints: (pointsCost: number) => boolean;
}

interface RewardItem {
  id: string;
  name: string;
  cost: number;
  description: string;
  category: 'training' | 'packaging' | 'discount';
  icon: string;
}

export default function ImpactHub({ language, stats, userPoints, unlockedBadges, onRedeemPoints }: ImpactHubProps) {
  const [successRedeem, setSuccessRedeem] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const rewards: RewardItem[] = [
    {
      id: 'r-1',
      name: language === 'fr' ? 'Formation: Comptabilité Simplifiée pour GIE' : 'Class: Simple Accounting for Coops',
      cost: 500,
      description: language === 'fr' ? 'Accès illimité au module vidéo + fiches pratiques pour apprendre à gérer les revenus et le stock local.' : 'Video training on rural supply chain management and bookkeeping.',
      category: 'training',
      icon: '🎓'
    },
    {
      id: 'r-2',
      name: language === 'fr' ? 'Lot de 50 Sacs d\'Emballages Kraft Biodégradables' : '50 Pack of Biodegradable Kraft Bags',
      cost: 800,
      description: language === 'fr' ? 'Sacs de transport écologiques en papier kraft recyclé estampillés du label de qualité verte AfriCoop.' : 'Eco-responsible bio storage bags stamped with green label logo.',
      category: 'packaging',
      icon: '🛍️'
    },
    {
      id: 'r-3',
      name: language === 'fr' ? 'Bon de Réduction Logistique - 2 500 FCFA' : 'Logistics Voucher - 2,500 FCFA Off',
      cost: 1200,
      description: language === 'fr' ? 'Réduction immédiate à valoir sur les frais de livraison de vos 3 prochaines commandes par éco-moto.' : 'Immediate discount applied to transport dispatcher fees for future cart checkouts.',
      category: 'discount',
      icon: '🚚'
    }
  ];

  const handleRedeem = (item: RewardItem) => {
    if (userPoints < item.cost) {
      alert(language === 'fr' ? 'Points insuffisants ! Continuez à acheter ou à investir pour accumuler des points solidaires.' : 'Not enough points! Keep supporting producers or projects to accumulate solidarity baraka.');
      return;
    }

    const ok = onRedeemPoints(item.cost);
    if (ok) {
      setSuccessRedeem(item.id);
      setTimeout(() => setSuccessRedeem(null), 3500);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Introduction text */}
      <div className="bg-gradient-to-r from-safari-green-700 via-safari-green-600 to-terra-600 p-6 rounded-3xl text-white space-y-2">
        <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
          {t.impactTitle}
          <TreePine className="w-5 h-5 text-safari-beige-100 fill-safari-beige-100" />
        </h2>
        <p className="text-xs text-safari-beige-50/90 font-medium max-w-2xl leading-relaxed">
          {t.impactDesc}
        </p>
      </div>

      {/* Bento Grid Metrics Visualizer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Jobs Sustained */}
        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between shadow-3xs hover:border-safari-green-600/30 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.jobsSustainedLabel}</span>
            <p className="text-2xl font-extrabold text-gray-800">{stats.jobsSustained}</p>
          </div>
          <p className="text-[11px] text-safari-green-600 font-bold mt-1">🌿 100% ruraux & locaux</p>
        </div>

        {/* Metric 2: Women Empowerment */}
        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between shadow-3xs hover:border-safari-green-600/30 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.womenEmpowered}</span>
            <p className="text-2xl font-extrabold text-gray-800">{stats.womenEmpoweredPercent}%</p>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div className="bg-terra-500 h-full rounded-full" style={{ width: `${stats.womenEmpoweredPercent}%` }}></div>
          </div>
        </div>

        {/* Metric 3: CO₂ Greenhouse Offset */}
        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between shadow-3xs hover:border-safari-green-600/30 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.co2Saved}</span>
            <p className="text-2xl font-extrabold text-gray-800">{stats.co2SavedKg.toLocaleString('fr-FR')} Kg</p>
          </div>
          <p className="text-[11px] text-safari-green-600 font-bold mt-1">🚴 Grâce aux trajets courts éco-motos</p>
        </div>

        {/* Metric 4: Micro-loans Repayment Rate */}
        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between shadow-3xs hover:border-safari-green-600/30 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.repaymentRate}</span>
            <p className="text-2xl font-extrabold text-gray-800">{stats.repaymentRatePercent}%</p>
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">🤝 Confiance et intégrité locale</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Gamification, loyalty points rewards store */}
        <div className="lg:col-span-3 bg-white border border-safari-beige-200 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-gray-100">
            <h3 className="font-extrabold text-sm text-gray-800 uppercase tracking-widest flex items-center gap-2">
              <Award className="w-5 h-5 text-terra-600 animate-pulse" />
              {language === 'fr' ? 'Boutique des Solidarités' : 'Solidarity Points Store'}
            </h3>
            <div className="bg-yellow-50 text-yellow-800 border border-yellow-200 py-1 px-3.5 rounded-full text-xs font-bold tracking-tight">
              🪙 {userPoints.toLocaleString('fr-FR')} points Baraka
            </div>
          </div>

          <p className="text-[11px] text-gray-400 font-medium leading-relaxed">
            {language === 'fr' 
              ? 'Échangez vos points baraka obtenus lors de vos achats ou investissements contre du matériel d\'expédition bio ou des cours de techniques d\'irrigation.'
              : 'Redeem your loyalty reward tokens against eco-responsible packages, crop safety guides, and logistics coupon benefits.'
            }
          </p>

          <div className="space-y-3 pt-1">
            {rewards.map(item => {
              const isClaimed = successRedeem === item.id;
              const hasEnough = userPoints >= item.cost;

              return (
                <div key={item.id} className="p-4 bg-safari-beige-50/50 rounded-2xl border border-safari-beige-100 flex items-start gap-4 hover:bg-safari-beige-100/30 transition-colors">
                  <div className="text-4xl p-2.5 bg-white rounded-xl border border-safari-beige-200 select-none shadow-3xs">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h4 className="font-bold text-xs text-gray-800 truncate">{item.name}</h4>
                      <span className="bg-yellow-100 text-yellow-950 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full inline-block shrink-0">
                        {item.cost} pts
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 leading-normal font-semibold">
                      {item.description}
                    </p>

                    {isClaimed ? (
                      <div className="text-[11px] font-bold text-safari-green-700 bg-safari-green-50 rounded-lg py-1 px-3 border border-safari-green-100 inline-block animate-bounce">
                        🎉 Échange validé ! Code de coupon: COOP-{item.id.toUpperCase()}-{Math.floor(Math.random() * 899 + 100)}
                      </div>
                    ) : (
                      <button
                        id={`btn-redeem-${item.id}`}
                        onClick={() => handleRedeem(item)}
                        disabled={!hasEnough}
                        className={`text-[10px] font-bold py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                          hasEnough
                            ? 'bg-terra-600 hover:bg-terra-700 text-white shadow-3xs'
                            : 'bg-gray-100 text-gray-400 border border-gray-200/50 cursor-not-allowed'
                        }`}
                      >
                        {language === 'fr' ? 'Échanger mes points' : 'Redeem rewards'}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unlocked badges showcase */}
        <div className="lg:col-span-2 bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-extrabold text-sm text-gray-800 uppercase tracking-widest">
              🏆 {language === 'fr' ? 'Mes Badges Umoja' : 'Solidarity Badges'}
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              
              {/* Badge 1 */}
              <div className="p-3 bg-safari-beige-100/35 border border-safari-beige-200 rounded-xl flex flex-col items-center text-center space-y-1 group">
                <span className="text-3xl filter saturate-100 shrink-0 group-hover:scale-110 transition-transform">🌱</span>
                <h4 className="font-extrabold text-[11px] text-gray-800">{t.badgeAmiDeLaTerre}</h4>
                <p className="text-[9px] text-gray-400 font-bold">1ère initiative verte</p>
                <span className="text-[8px] uppercase font-semibold text-safari-green-600 px-1.5 p-0.5 bg-safari-green-50 rounded-full">
                  Remporté
                </span>
              </div>

              {/* Badge 2 */}
              <div className="p-3 bg-safari-beige-100/35 border border-safari-beige-200 rounded-xl flex flex-col items-center text-center space-y-1 group">
                <span className="text-3xl filter saturate-100 shrink-0 group-hover:scale-110 transition-transform">🌾</span>
                <h4 className="font-extrabold text-[11px] text-gray-800">{t.badgeFirstSale}</h4>
                <p className="text-[9px] text-gray-400 font-bold">Mise en vente d'article</p>
                <span className="text-[8px] uppercase font-semibold text-safari-green-600 px-1.5 p-0.5 bg-safari-green-50 rounded-full">
                  Remporté
                </span>
              </div>

              {/* Badge 3 */}
              <div className="p-3 bg-safari-beige-100/35 border border-safari-beige-200 rounded-xl flex flex-col items-center text-center space-y-1 group opacity-60">
                <span className="text-3xl grayscale shrink-0">🤝</span>
                <h4 className="font-extrabold text-[11px] text-gray-400">{t.badgeSustainer}</h4>
                <p className="text-[9px] text-gray-400 font-bold">Financer 5 projets ruraux</p>
                <span className="text-[8px] uppercase font-semibold text-gray-400 px-1.5 p-0.5 bg-gray-50 rounded-full">
                  À Débloquer
                </span>
              </div>

              {/* Badge 4 */}
              <div className="p-3 bg-safari-beige-100/35 border border-safari-beige-200 rounded-xl flex flex-col items-center text-center space-y-1 group opacity-60">
                <span className="text-3xl grayscale shrink-0">🦁</span>
                <h4 className="font-extrabold text-[11px] text-gray-400">Ambassadeur Lion</h4>
                <p className="text-[9px] text-gray-400 font-bold">Accumuler 5000pts baraka</p>
                <span className="text-[8px] uppercase font-semibold text-gray-400 px-1.5 p-0.5 bg-gray-50 rounded-full">
                  À Débloquer
                </span>
              </div>

            </div>
          </div>

          <div className="mt-5 bg-gradient-to-tr from-[#FAF6E9] to-white p-3 rounded-lg border border-safari-beige-200 text-center">
            <span className="text-xs font-bold text-gray-700">🏆 Niveau Rank: <span className="text-terra-600 font-extrabold">Ambassadeur Umoja</span></span>
          </div>
        </div>

      </div>
    </div>
  );
}
