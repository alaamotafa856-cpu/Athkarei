import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Star, Frown, Smile, Meh } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export function RateAppModal() {
  const { language, isRateAppModalOpen, setRateAppModalOpen } = useStore();
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Check if the user has already rated the app
    const hasRated = localStorage.getItem('hasRatedApp');
    
    // Check how many times the user has visited
    const visitCountStr = localStorage.getItem('appVisitCount');
    let visitCount = visitCountStr ? parseInt(visitCountStr, 10) : 0;
    
    // Only increment on fresh loads
    visitCount++;
    localStorage.setItem('appVisitCount', visitCount.toString());

    // Show modal if not rated and visit count > 2 (to simulate "used it for a while")
    if (!hasRated && visitCount > 2) {
      const timer = setTimeout(() => {
        if (!useStore.getState().isRateAppModalOpen) {
          setRateAppModalOpen(true);
        }
      }, 5000); // Wait 5 seconds after opening the app
      
      return () => clearTimeout(timer);
    }
    
    // For testing purposes, if they haven't rated, show it on first load after 30 seconds
    if (!hasRated && visitCount <= 2) {
      const timer = setTimeout(() => {
        if (!localStorage.getItem('hasRatedApp') && !useStore.getState().isRateAppModalOpen) {
           setRateAppModalOpen(true);
        }
      }, 30000); // 30 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleRate = async (rating: 'excellent' | 'good' | 'bad') => {
    // Save locally
    localStorage.setItem('hasRatedApp', 'true');
    setIsSubmitted(true);
    
    // Save to Firestore if user is authenticated
    if (auth.currentUser) {
      try {
        const ratingDocRef = doc(db, 'ratings', auth.currentUser.uid);
        await setDoc(ratingDocRef, {
          userId: auth.currentUser.uid,
          rating: rating,
          createdAt: serverTimestamp()
        }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'ratings');
      }
    }
    
    setTimeout(() => {
      setRateAppModalOpen(false);
      // reset for next time (in case opened from settings)
      setTimeout(() => setIsSubmitted(false), 500);
    }, 2000);
  };

  if (!isRateAppModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-[#EFEFEF] dark:bg-[#1f2937] w-full max-w-sm rounded-[2rem] p-8 shadow-2xl relative"
        >
          {isSubmitted ? (
            <div className="text-center py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Smile size={40} />
              </motion.div>
              <h3 className="text-2xl font-black mb-2 font-['Cairo']">
                {language === 'ar' ? 'شكراً لك!' : 'Thank you!'}
              </h3>
              <p className="text-muted-foreground font-['Cairo']">
                {language === 'ar' ? 'رأيك يهمنا جداً لتحسين التطبيق.' : 'Your feedback is very important to us.'}
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-24 h-24 bg-[#41A57A] text-white rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl relative overflow-hidden">
                 {/* App Logo - custom SVG for a mosque/athkar style */}
                 <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 15L45 25V40H20C17.2386 40 15 42.2386 15 45V85H85V45C85 42.2386 82.7614 40 80 40H55V25L50 15Z" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M50 5V15" stroke="white" strokeWidth="6" strokeLinecap="round"/>
                    <path d="M30 85V55C30 49.4772 34.4772 45 40 45H60C65.5228 45 70 49.4772 70 55V85" stroke="white" strokeWidth="6" strokeLinecap="round"/>
                    <circle cx="50" cy="9" r="3" fill="white"/>
                 </svg>
              </div>
              
              <h2 className="text-[28px] font-black mb-10 font-['Cairo'] text-foreground tracking-tight">
                {language === 'ar' ? 'هل يعجبك تطبيق أذكار؟' : 'Do you like Athkar App?'}
              </h2>
              
              <div className="flex justify-center items-center gap-4 mb-4">
                <button 
                  onClick={() => handleRate('excellent')}
                  className="flex flex-col items-center gap-2 group transition-transform hover:scale-110 active:scale-95 flex-1"
                >
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full bg-[#B2D1C1] text-[#1b5e3a] flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                     <Smile size={38} strokeWidth={2.5} />
                  </div>
                  <span className="font-bold font-['Cairo'] text-[#1b5e3a] dark:text-[#88d8b0] text-lg">
                    {language === 'ar' ? 'ممتاز' : 'Excellent'}
                  </span>
                </button>
                
                <button 
                  onClick={() => handleRate('good')}
                  className="flex flex-col items-center gap-2 group transition-transform hover:scale-110 active:scale-95 flex-1"
                >
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full bg-[#B2D1C1] text-[#1b5e3a] flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                     <Meh size={38} strokeWidth={2.5} />
                  </div>
                  <span className="font-bold font-['Cairo'] text-[#1b5e3a] dark:text-[#88d8b0] text-lg">
                    {language === 'ar' ? 'جيد' : 'Good'}
                  </span>
                </button>

                <button 
                  onClick={() => handleRate('bad')}
                  className="flex flex-col items-center gap-2 group transition-transform hover:scale-110 active:scale-95 flex-1"
                >
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full bg-[#B2D1C1] text-[#1b5e3a] flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                     <Frown size={38} strokeWidth={2.5} />
                  </div>
                  <span className="font-bold font-['Cairo'] text-[#1b5e3a] dark:text-[#88d8b0] text-lg">
                    {language === 'ar' ? 'ليس جيدًا' : 'Not good'}
                  </span>
                </button>
              </div>
            </div>
          )}
          
          <button 
            onClick={() => setRateAppModalOpen(false)}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            ✕
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
