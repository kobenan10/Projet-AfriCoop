/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Truck, Smartphone, Star, MapPin, Play, Award, Compass, Search } from 'lucide-react';
import { DeliveryTask, DeliveryDriver, Language, TRANSLATIONS } from '../types';

interface LogisticsHubProps {
  language: Language;
  tasks: DeliveryTask[];
  onUpdateTask: (updatedTasks: DeliveryTask[]) => void;
}

export default function LogisticsHub({ language, tasks, onUpdateTask }: LogisticsHubProps) {
  const [selectedTask, setSelectedTask] = useState<DeliveryTask | null>(tasks[0] || null);
  const [isSimulating, setIsSimulating] = useState(false);

  const t = TRANSLATIONS[language];

  // Run Real-time Coordinates Movement effect when simulating
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        const updated = tasks.map(task => {
          if (task.status === 'transit') {
            const nextProgress = task.progress + 5;
            if (nextProgress >= 100) {
              const updatedDrv = task.driver 
                ? { ...task.driver, status: 'available' as const } 
                : undefined;
              return {
                ...task,
                progress: 100,
                status: 'delivered' as const,
                driver: updatedDrv,
                currentX: task.endX,
                currentY: task.endY
              };
            }
            // Interpolate coordinates
            const pct = nextProgress / 100;
            const curX = task.startX + (task.endX - task.startX) * pct;
            const curY = task.startY + (task.endY - task.startY) * pct;
            return {
              ...task,
              progress: nextProgress,
              currentX: curX,
              currentY: curY
            };
          }
          return task;
        });

        onUpdateTask(updated);

        // Keep local selectedTask in sync with movements
        if (selectedTask) {
          const matched = updated.find(t => t.id === selectedTask.id);
          if (matched) setSelectedTask(matched);
        }

        // Auto-stop simulation if all tasks in transit are delivered
        const activeTransitCount = updated.filter(t => t.status === 'transit').length;
        if (activeTransitCount === 0) {
          setIsSimulating(false);
        }
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isSimulating, tasks, selectedTask]);

  const startRouteSimulation = (task: DeliveryTask) => {
    // Switch task status to transit to trigger animated coordinates
    const updated = tasks.map(t => {
      if (t.id === task.id) {
        return {
          ...t,
          status: 'transit' as const,
          progress: 0,
          currentX: t.startX,
          currentY: t.startY
        };
      }
      return t;
    });
    onUpdateTask(updated);
    setIsSimulating(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200 font-bold';
      case 'transit':
        return 'bg-sky-100 text-sky-800 border-sky-200 font-bold animate-pulse';
      case 'assigned':
        return 'bg-amber-100 text-amber-800 border-amber-200 font-bold';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 font-bold';
    }
  };

  const vehicleToLabel = (v: 'moto' | 'tricycle' | 'taxi_commun') => {
    switch (v) {
      case 'moto': return '🏍️ Eco-Moto';
      case 'tricycle': return '🛺 Triporteur';
      case 'taxi_commun': return '🚗 Taxi Partagé';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Intro section */}
      <div className="bg-gradient-to-r from-terra-600 via-terra-500 to-safari-green-600 p-6 rounded-3xl text-white space-y-2">
        <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
          {t.logisticsTitle}
          <Truck className="w-5 h-5" />
        </h2>
        <p className="text-xs text-safari-beige-50/90 font-medium max-w-2xl leading-relaxed">
          {t.logisticsSubtitle} Un système de dispatching auto-géré réduisant les coûts de transport de moitié pour les coopératives rurales.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left Side: Deliveries and drivers list */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl space-y-4">
            <h3 className="font-bold text-sm text-gray-800 uppercase tracking-widest flex items-center gap-2">
              <Compass className="w-4 h-4 text-terra-600" />
              {language === 'fr' ? 'Colis Communs' : 'Coop Shipments'}
            </h3>

            <div className="space-y-3">
              {tasks.map(task => (
                <button
                  key={task.id}
                  id={`btn-select-task-${task.id}`}
                  onClick={() => setSelectedTask(task)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                    selectedTask?.id === task.id
                      ? 'bg-terra-50 border-terra-600 shadow-3xs hover:bg-terra-100/30'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-gray-800">{task.orderId}</span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full border ${getStatusBadge(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-gray-500 truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-terra-600" />
                      {task.destination}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold text-gray-800">{task.deliveryFeeXOF} F</p>
                    <p className="text-[10px] text-gray-400 font-bold">{task.distanceKm} km</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats information bar */}
          <div className="bg-safari-beige-100/40 border border-safari-beige-200 p-4 rounded-xl flex items-center gap-3">
            <Award className="w-5 h-5 text-safari-green-600" />
            <p className="text-[10px] text-gray-600 font-bold leading-normal">
              {language === 'fr' 
                ? 'Les livreurs reçoivent 85% de la course directement sur leur Mobile Money, contre seulement 40% sur les plateformes classiques.'
                : 'Eco-riders keep 85% of each delivery payment directly into their Wave/MoMo wallet, unlocking high local economic sustainability.'
              }
            </p>
          </div>
        </div>

        {/* Right Side: Map and path movement tracker */}
        <div className="lg:col-span-3 bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2.5 border-b border-gray-100">
              <div>
                <h3 className="font-extrabold text-sm text-gray-800">
                  📍 {language === 'fr' ? 'Géolocalisation & Suivi' : 'Real-time Route Tracking'}
                </h3>
                {selectedTask && (
                  <p className="text-[11px] text-gray-400 font-bold">
                    {language === 'fr' ? 'Destinataire' : 'Recipient'}: <span className="text-gray-600">{selectedTask.recipientName}</span>
                  </p>
                )}
              </div>
              
              {selectedTask && selectedTask.status !== 'delivered' && (
                <button
                  id="btn-simulate-route"
                  onClick={() => startRouteSimulation(selectedTask)}
                  disabled={isSimulating && selectedTask.status === 'transit'}
                  className="bg-safari-green-600 hover:bg-safari-green-700 disabled:opacity-50 text-white font-bold text-xs py-1.5 px-3 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isSimulating ? (language === 'fr' ? 'En livraison...' : 'Delivering...') : (language === 'fr' ? 'Lancer trajet' : 'Dispatch Rider')}
                </button>
              )}
            </div>

            {/* Custom Interactive SVG grid map representing roads as a circuit */}
            <div className="relative bg-[#FAF6E9] h-64 w-full rounded-2xl border border-safari-beige-200 shadow-inner overflow-hidden flex items-center justify-center">
              
              {/* Simulated Map details (Streets, Parks, Rivers representations) */}
              <svg className="absolute inset-0 w-full h-full text-safari-beige-200/50" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(44, 110, 73, 0.04)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                {/* Simulated organic River */}
                <path d="M -20,120 Q 150,80 300,160 T 600,100" fill="none" stroke="#A9D3E9" strokeWidth="12" strokeLinecap="round" opacity="0.6" />
                <path d="M -20,120 Q 150,80 300,160 T 600,100" fill="none" stroke="#CBE4F1" strokeWidth="4" strokeLinecap="round" opacity="0.8" strokeDasharray="5,5" />
                {/* Simulated Roads lines */}
                <line x1="10%" y1="20%" x2="80%" y2="90%" stroke="#EAD9BA" strokeWidth="8" strokeLinecap="round" />
                <line x1="20%" y1="80%" x2="75%" y2="25%" stroke="#EAD9BA" strokeWidth="8" strokeLinecap="round" />
                <line x1="20%" y1="80%" x2="80%" y2="90%" stroke="#EAD9BA" strokeWidth="5" strokeLinecap="round" />
              </svg>

              {/* Path line overlay for active task */}
              {selectedTask && (
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <line
                    x1={`${selectedTask.startX}%`}
                    y1={`${selectedTask.startY}%`}
                    x2={`${selectedTask.endX}%`}
                    y2={`${selectedTask.endY}%`}
                    stroke="#C25E2D"
                    strokeWidth="3"
                    strokeDasharray="6,4"
                    strokeLinecap="round"
                    className="animate-pulse"
                  />
                </svg>
              )}

              {/* Start Point Pin */}
              {selectedTask && (
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 p-1.5 bg-safari-green-600 text-white rounded-full border border-white flex items-center justify-center shadow"
                  style={{ left: `${selectedTask.startX}%`, top: `${selectedTask.startY}%` }}
                  title="Point Coop / Boutique"
                >
                  <MapPin className="w-3.5 h-3.5" />
                </div>
              )}

              {/* End Point Pin */}
              {selectedTask && (
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 p-1.5 bg-terra-600 text-white rounded-full border border-white flex items-center justify-center shadow animate-bounce"
                  style={{ left: `${selectedTask.endX}%`, top: `${selectedTask.endY}%` }}
                  title="Recipient Address"
                >
                  <MapPin className="w-3.5 h-3.5" />
                </div>
              )}

              {/* Animated Driver Rider Marker */}
              {selectedTask && selectedTask.status !== 'pending' && (
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 bg-white border-2 border-terra-600 p-1 px-1.5 rounded-full shadow-md flex items-center justify-center gap-1 hover:scale-110 transition-transform duration-300"
                  style={{ left: `${selectedTask.currentX}%`, top: `${selectedTask.currentY}%` }}
                >
                  <span className="text-sm select-none">🏍️</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-safari-green-600 animate-ping"></div>
                </div>
              )}

              {/* Fallback label */}
              {!selectedTask && (
                <p className="text-xs text-gray-400 font-bold">Sélectionnez une livraison pour lancer le suivi GPS</p>
              )}
            </div>
          </div>

          {/* Active selected task information sheet */}
          {selectedTask && (
            <div className="mt-5 p-4 bg-safari-beige-50/50 rounded-xl border border-safari-beige-200 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  📦 {language === 'fr' ? 'Infos colis' : 'Package attributes'}
                </p>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs text-gray-800">Commande {selectedTask.orderId}</h4>
                  <p className="text-[11px] text-gray-600 font-medium">Destination: {selectedTask.destination}</p>
                  <p className="text-[11px] text-gray-400 font-medium">{language === 'fr' ? 'À collecter chez' : 'Collect from'}: <span className="font-bold text-gray-600">Apiculture de Kolda</span></p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  🤠 {language === 'fr' ? 'Votre livreur' : 'Rider identity'}
                </p>
                {selectedTask.driver ? (
                  <div className="flex gap-2.5 items-center">
                    <div className="w-10 h-10 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-xl shadow-3xs">
                      {selectedTask.driver.avatar}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-gray-800">{selectedTask.driver.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                        {vehicleToLabel(selectedTask.driver.vehicle)}
                        <span className="text-yellow-500 font-normal">★ {selectedTask.driver.rating}</span>
                      </p>
                      <p className="text-[9px] font-mono font-extrabold text-gray-500">{selectedTask.recipientPhone}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-amber-600 font-bold py-1 bg-amber-50 rounded-lg text-center border border-amber-100">
                    🔍 {language === 'fr' ? 'Recherche de chauffeur éco-moto...' : 'Searching nearby eco-runners...'}
                  </p>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
