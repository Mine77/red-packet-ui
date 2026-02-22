/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, LogOut, Sparkles, Coins } from 'lucide-react';
import confetti from 'canvas-confetti';

type Page = 'envelope' | 'result';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('envelope');
  const [amount, setAmount] = useState<number>(0);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    // Generate a "lucky" ETH amount
    const luckyAmount = parseFloat((Math.random() * 0.08 + 0.008).toFixed(4));
    setAmount(luckyAmount);

    // Transition after animation
    setTimeout(() => {
      setCurrentPage('result');
      setIsOpening(false);
      triggerConfetti();
    }, 800);
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleLogout = () => {
    setCurrentPage('envelope');
    setAmount(0);
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4 font-sans overflow-hidden">
      <AnimatePresence mode="wait">
        {currentPage === 'envelope' ? (
          <EnvelopePage key="envelope" onOpen={handleOpen} isOpening={isOpening} />
        ) : (
          <ResultPage 
            key="result" 
            amount={amount} 
            onLogout={handleLogout} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function EnvelopePage({ onOpen, isOpening }: { onOpen: () => void; isOpening: boolean; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, rotate: -10 }}
      className="relative w-full max-w-sm aspect-[3/4] bg-red-600 rounded-2xl shadow-2xl border-4 border-red-700 flex flex-col items-center justify-between p-8 overflow-hidden"
    >
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-red-700/30 rounded-b-[100%] transform -translate-y-1/2" />
      
      <div className="z-10 text-center mt-12">
        <motion.div
          animate={isOpening ? { scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] } : {}}
          transition={{ duration: 0.5, repeat: isOpening ? Infinity : 0 }}
        >
          <h1 className="text-yellow-400 font-serif italic text-4xl font-bold tracking-widest mb-2">
            福
          </h1>
          <p className="text-red-100/80 text-sm uppercase tracking-[0.3em] font-medium">
            Lucky Packet
          </p>
        </motion.div>
      </div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onOpen}
        disabled={isOpening}
        className="z-20 w-24 h-24 bg-yellow-400 rounded-full shadow-[0_0_30px_rgba(250,204,21,0.4)] border-4 border-yellow-500 flex items-center justify-center group cursor-pointer"
      >
        <motion.div
          animate={isOpening ? { rotate: 360 } : {}}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="text-red-700 font-bold text-xl uppercase"
        >
          Open
        </motion.div>
      </motion.button>

      <div className="z-10 text-center mb-8">
        <p className="text-yellow-400/60 text-xs font-mono tracking-tighter">
          TAP TO UNLOCK YOUR FORTUNE
        </p>
      </div>

      {/* Bottom flap decoration */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-red-800/20" />
    </motion.div>
  );
}

function ResultPage({ 
  amount, 
  onLogout 
}: { 
  amount: number; 
  onLogout: () => void;
  key?: string;
}) {
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirmWithdraw = () => {
    if (!walletAddress.trim()) {
      alert('Please enter a valid wallet address');
      return;
    }
    // Simulate withdrawal
    setIsSuccess(true);
    setTimeout(() => {
      alert(`Successfully initiated withdrawal of ${amount.toFixed(4)} ETH to ${walletAddress} on Arbitrum`);
      setIsWithdrawing(false);
      setIsSuccess(false);
      setWalletAddress('');
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md bg-white rounded-[32px] shadow-xl p-8 flex flex-col items-center text-center relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-50 -z-10" />

      <AnimatePresence mode="wait">
        {!isWithdrawing ? (
          <motion.div
            key="amount-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-2xl mb-4">
                <Sparkles className="text-red-600 w-8 h-8" />
              </div>
              <h2 className="text-stone-500 text-sm font-semibold uppercase tracking-widest">
                Congratulations!
              </h2>
            </motion.div>

            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12, delay: 0.4 }}
              className="mb-12"
            >
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-7xl font-black tracking-tighter text-stone-900">
                  {amount.toFixed(4)}
                </span>
                <span className="text-2xl font-bold text-stone-400">ETH</span>
              </div>
              <p className="text-stone-400 mt-2 font-mono text-xs uppercase tracking-widest">Arbitrum Network</p>
              <p className="text-stone-300 mt-1 font-mono text-[10px]">TX ID: #LP-{Math.floor(Math.random() * 100000)}</p>
            </motion.div>

            <div className="w-full space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsWithdrawing(true)}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-200"
              >
                <Wallet className="w-5 h-5" />
                Withdraw Funds
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onLogout}
                className="w-full bg-stone-100 hover:bg-stone-200 text-stone-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="withdraw-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full"
          >
            <div className="mb-8">
              <h2 className="text-stone-900 text-2xl font-bold mb-2">Withdraw Funds</h2>
              <p className="text-stone-500 text-sm">Enter your digital wallet address below to receive your lucky reward.</p>
            </div>

            <div className="mb-8 text-left">
              <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2 ml-1">
                Wallet Address
              </label>
              <input
                type="text"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder="e.g. 0x71C... or bc1q..."
                className="w-full bg-stone-50 border-2 border-stone-100 rounded-2xl px-4 py-4 focus:border-red-500 focus:outline-none transition-colors font-mono text-sm"
              />
            </div>

            <div className="w-full space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConfirmWithdraw}
                disabled={isSuccess}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-200 disabled:opacity-50"
              >
                {isSuccess ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <Wallet className="w-5 h-5" />
                )}
                {isSuccess ? 'Processing...' : 'Confirm Withdrawal'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsWithdrawing(false)}
                disabled={isSuccess}
                className="w-full bg-stone-100 hover:bg-stone-200 text-stone-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                Back
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex items-center gap-2 text-stone-300">
        <Coins className="w-4 h-4" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Secure Arbitrum Transfer</span>
      </div>
    </motion.div>
  );
}
