/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Leaf, Award, CheckCircle, RefreshCw, Layers, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { CrowdfundingProject, Language, TRANSLATIONS } from '../types';

interface InvestHubProps {
  language: Language;
  projects: CrowdfundingProject[];
  onInvestProject: (projectId: string, amount: number) => void;
}

export default function InvestHub({ language, projects, onInvestProject }: InvestHubProps) {
  const [pledgeAmount, setPledgeAmount] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'projects' | 'blockchain'>('projects');
  const [successAnimation, setSuccessAnimation] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const handlePledge = (projectId: string) => {
    const rawAmt = pledgeAmount[projectId];
    if (!rawAmt || isNaN(Number(rawAmt)) || Number(rawAmt) <= 0) return;
    
    // Process local state pledge
    onInvestProject(projectId, Number(rawAmt));
    
    // Reset pledge input for this project
    setPledgeAmount(prev => ({ ...prev, [projectId]: '' }));

    // Flash success message for this card
    setSuccessAnimation(projectId);
    setTimeout(() => setSuccessAnimation(null), 3500);
  };

  // Solidity code preview for educational transparency
  const solidityCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract AfriCoopSolidarityGroup {
    address public mediator = 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266; // AfriCoop local office
    uint256 public constant roiPercentRule = 7; // Estimated cooperative returns

    struct GIEProject {
        address payable creatorAddress;
        uint256 fundingGoal;
        uint256 totalRaised;
        uint256 activeTermMonths;
        bool isDisbursed;
    }

    mapping(uint256 => GIEProject) public projects;

    event SolidarityFunded(uint256 indexed projectId, address indexed backer, uint256 amount);
    event ProfitReturned(uint256 indexed projectId, uint256 yieldPaid);
}`;

  return (
    <div className="space-y-6">
      
      {/* Intro section */}
      <div className="bg-gradient-to-r from-safari-green-700 via-safari-green-600 to-terra-600 p-6 rounded-3xl text-white space-y-2">
        <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
          {t.investTitle}
          <Leaf className="w-5 h-5 text-safari-beige-100 fill-safari-beige-100" />
        </h2>
        <p className="text-xs text-safari-beige-50/90 font-medium max-w-2xl leading-relaxed">
          {t.investSubtitle} Suivez l'allocation de chaque franc en toute confiance grâce au registre partagé sur la blockchain verte Celo.
        </p>

        {/* Local Tab Switcher */}
        <div className="flex gap-2 pt-2.5">
          <button
            id="tab-projects"
            onClick={() => setActiveTab('projects')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-white text-safari-green-700 shadow-sm'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            📋 {language === 'fr' ? 'Projets Communs' : 'Coop Projects'}
          </button>
          <button
            id="tab-blockchain"
            onClick={() => setActiveTab('blockchain')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'blockchain'
                ? 'bg-white text-safari-green-700 shadow-sm'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {language === 'fr' ? 'Contrat Solidity (Celo / EVM)' : 'Solidity Code (Celo)'}
          </button>
        </div>
      </div>

      {activeTab === 'projects' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map(project => {
            const isFull = project.raisedXOF >= project.targetXOF;
            const percentage = Math.min(100, Math.round((project.raisedXOF / project.targetXOF) * 100));
            const isJustFunded = successAnimation === project.id;

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="bg-white rounded-3xl border border-safari-beige-200 shadow-3xs overflow-hidden flex flex-col justify-between hover:border-safari-green-600/30 transition-all duration-300 group hover:shadow-lg relative"
              >
                {/* Visual Header */}
                <div className="bg-gradient-to-br from-safari-beige-100 to-safari-beige-50 h-36 flex items-center justify-center text-6xl relative select-none">
                  <span className="group-hover:scale-110 transition-transform duration-300">{project.image}</span>
                  <div className="absolute top-3 left-3 bg-safari-green-600 text-white text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full border border-safari-green-700 shadow-3xs">
                    {project.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[10px] font-bold text-gray-500 py-1 px-2.5 rounded-full border border-safari-beige-200">
                    {project.location}
                  </div>
                  
                  {/* Decorative stamp for completed campaigns */}
                  {isFull && (
                    <div className="absolute -bottom-2 -right-2 rotate-12 bg-safari-green-600 dark:bg-safari-green-700 text-white font-extrabold text-[10px] uppercase tracking-widest py-1 px-3.5 rounded-lg shadow-sm border border-safari-green-500">
                      ✅ {language === 'fr' ? 'COMPLET' : 'FUNDED'}
                    </div>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-sm text-gray-800 line-clamp-1 group-hover:text-safari-green-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-400">
                      {language === 'fr' ? 'Porteur de Projet' : 'Project Creator'}: <span className="text-gray-600 font-bold">{project.creator}</span>
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold line-clamp-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Fund Tracking & Metrics */}
                  <div className="space-y-3.5">
                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-extrabold text-gray-700">{percentage}% {language === 'fr' ? 'Financé' : 'Funded'}</span>
                        <span className="text-gray-400 font-bold">
                          {project.raisedXOF.toLocaleString('fr-FR')} F / {project.targetXOF.toLocaleString('fr-FR')} F
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-safari-green-600 h-full transition-all duration-1000"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold text-gray-500 bg-safari-beige-50/50 p-2.5 rounded-xl border border-safari-beige-100">
                      <div className="border-r border-safari-beige-200">
                        <p className="text-xs font-extrabold text-safari-green-600">+{project.roiPercent}%</p>
                        <p className="text-[9px] uppercase font-bold text-gray-400">{language === 'fr' ? 'ROI Estimé' : 'Yield ROI'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-gray-700">{project.durationMonths} m</p>
                        <p className="text-[9px] uppercase font-bold text-gray-400">{language === 'fr' ? 'Remboursement' : 'Term Length'}</p>
                      </div>
                    </div>

                    {/* Blockchain Hash info */}
                    <div className="text-[10px] font-medium font-mono text-gray-400 bg-gray-50 p-1.5 rounded-lg border border-gray-100 flex items-center justify-between select-all">
                      <span className="font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-safari-green-600" />
                        Smart Contract:
                      </span>
                      <span>{project.smartContract}</span>
                    </div>

                    {/* Smart investment action */}
                    {isJustFunded ? (
                      <div className="bg-safari-green-50 border border-safari-green-200 text-safari-green-800 p-3 rounded-xl text-center space-y-1 animate-pulse">
                        <p className="text-xs font-bold font-mono">🚀 Transaction Celo envoyée !</p>
                        <p className="text-[10px] text-safari-green-600 font-semibold">
                          Félicitations ! Votre pledge est enregistré sur la blockchain verte.
                        </p>
                      </div>
                    ) : (
                      <div className="flex gap-2.5">
                        <input
                          type="number"
                          id={`pledge-input-${project.id}`}
                          placeholder="Montant F"
                          disabled={isFull}
                          value={pledgeAmount[project.id] || ''}
                          onChange={(e) => setPledgeAmount(prev => ({ ...prev, [project.id]: e.target.value }))}
                          className="w-1/2 px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 focus:outline-none focus:border-safari-green-600 bg-white"
                        />
                        <button
                          id={`btn-pledge-${project.id}`}
                          disabled={isFull}
                          onClick={() => handlePledge(project.id)}
                          className="w-1/2 py-2 bg-safari-green-600 hover:bg-safari-green-700 disabled:opacity-40 text-white font-bold text-xs tracking-wider rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          {t.investNow}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-gray-900 text-gray-100 p-5 rounded-2xl space-y-4 border border-gray-800 shadow-inner">
          <div className="flex justify-between items-center pb-3 border-b border-gray-800">
            <div>
              <h3 className="font-bold text-sm tracking-widest text-safari-green-400 font-mono">
                AfriCoopSolidarityGroup.sol
              </h3>
              <p className="text-[10px] text-gray-400 font-bold font-mono">
                Deploiement : Celo Testnet Alfajores Network ver. 0.8.20
              </p>
            </div>
            <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full animate-ping"></div>
          </div>

          <div className="relative">
            <pre className="text-[10px] font-mono leading-relaxed overflow-x-auto p-4 bg-gray-950 rounded-xl border border-gray-800 text-green-300 scrollbar-thin max-h-[350px]">
              <code>{solidityCode}</code>
            </pre>
          </div>

          <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700 flex items-center gap-3.5">
            <Heart className="w-5 h-5 text-terra-500 fill-terra-500 flex-shrink-0 animate-pulse" />
            <p className="text-[11px] text-gray-300 font-medium leading-relaxed">
              {language === 'fr' 
                ? "L'usage de Solidity assure que les fonds déposés ne peuvent être débloqués qu'avec la validation mutuelle de l'acheteur-investisseur et du porteur de projet, assurant une gouvernance 100% de confiance."
                : "Using smart contracts ensures that funds are deposited directly into escrow and are only unlocked upon mutual confirmation by both parties, protecting community investments."
              }
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
