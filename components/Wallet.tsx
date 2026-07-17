'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Transaction {
    id: string;
  type: string;
  amount: number;
  date: string;
  description: string;
  status: string;
}

export const WalletComponent = () => {
  const [showBalance, setShowBalance] = useState(true);
  const balance = 4250.50;
  const monthlyEarnings = 1250.00;

  const transactions: Transaction[] = [
{ id: '1', type: 'donation', amount: 150.00, date: '2024-07-15', description: 'Doacao de seguidor', status: 'completed' },
{ id: '2', type: 'subscription', amount: 99.90, date: '2024-07-14', description: 'Assinatura mensal', status: 'completed' },
  ];

  return (
        <div className="min-h-screen bg-premium-dark p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-3xl p-8 border border-purple-500 shadow-2xl"
          >
        <div className="flex items-center justify-between">
          <div>
                <p className="text-purple-300 text-sm font-semibold">SALDO DISPONIVEL</p>
                <div className="flex items-center gap-4 mt-2">
                  <h1 className="text-5xl font-black text-white">
{showBalance ? `R$ ${balance.toFixed(2)}` : '******'}
              </h1>
              <button onClick={() => setShowBalance(!showBalance)} className="p-2 hover:bg-purple-500 rounded-full transition">
{showBalance ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">GANHOS ESTE MES</p>
          <p className="text-2xl font-bold text-white mt-2">R$ {monthlyEarnings.toFixed(2)}</p>
        </motion.div>

        <motion.div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">TRANSACOES</p>
          <p className="text-2xl font-bold text-white mt-2">{transactions.length}</p>
        </motion.div>

        <motion.div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">TAXA MEDIA</p>
          <p className="text-2xl font-bold text-white mt-2">2.99%</p>
        </motion.div>
      </div>

      <button className="w-full mb-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:shadow-2xl transition-all">
        Sacar Agora
      </button>

      <div>
        <h2 className="text-white text-xl font-bold mb-4">TRANSACOES RECENTES</h2>
        <div className="space-y-3">
{transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-xl border border-slate-700">
              <div>
                <p className="text-white font-semibold">{tx.description}</p>
                <p className="text-gray-400 text-sm">{tx.date}</p>
              </div>
              <div className="text-right">
                <p className="text-green-400 font-bold">+R$ {tx.amount.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletComponent;
