import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../store';
import { useTranslation } from '../i18n';
import { Sparkles, Moon } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export function OnboardingScreen() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const setUserName = useStore(s => s.setUserName);
  const { language } = useTranslation();

  const handleStart = () => {
    if (name.trim()) {
      setUserName(name.trim());
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Save User Doc
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, {
        uid: user.uid,
        displayName: user.displayName || 'Muslim',
        email: user.email,
        createdAt: serverTimestamp()
      }, { merge: true });

      // If this is the specific admin user, try creating the admin doc
      if (user.email === 'alaamotafa856@gmail.com') {
        const adminRef = doc(db, 'admins', user.uid);
        try {
          await setDoc(adminRef, {
            email: user.email,
            createdAt: serverTimestamp()
          }, { merge: true });
        } catch (adminErr) {
          console.warn("Failed to set admin flags: ", adminErr);
        }
      }

      setUserName(user.displayName || 'Muslim');
    } catch (e) {
      console.error(e);
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full bg-transparent items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-xs w-full flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-mid rounded-full flex items-center justify-center shadow-lg border border-gold/30 mb-8 relative">
          <Moon size={48} className="text-gold relative z-10" />
          <Sparkles size={20} className="text-gold/50 absolute top-2 right-2 animate-pulse" />
        </div>
        
        <h1 className="text-3xl font-bold text-gold mb-2">
          {language === 'ar' ? 'أهلاً بك' : 'Welcome'}
        </h1>
        <p className="text-light text-sm mb-10">
          {language === 'ar' ? 'رفيقك اليومي للذكر والدعاء وكل ما يحتاجه المسلم.' : 'Your daily companion for Dhikr, Dua, and everything a Muslim needs.'}
        </p>

        <div className="w-full text-start mb-2 text-xs font-bold text-light">
          {language === 'ar' ? 'ما اسمك؟' : 'What is your name?'}
        </div>
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={language === 'ar' ? 'أدخل اسمك هنا...' : 'Enter your name...'}
          className="w-full bg-mid border border-border rounded-xl px-4 py-3 text-text outline-none focus:border-gold mb-6"
          dir="auto"
        />

        <button 
          onClick={handleStart}
          disabled={!name.trim()}
          className="w-full bg-gold text-dark font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-gold/20 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2 mb-4"
        >
          {language === 'ar' ? 'ابدأ كزائر' : 'Start as Guest'}
          <Sparkles size={18} />
        </button>

        <div className="flex items-center gap-3 w-full mb-4 opacity-50">
           <div className="flex-1 h-px bg-border"></div>
           <span className="text-xs font-bold">{language === 'ar' ? 'أو' : 'OR'}</span>
           <div className="flex-1 h-px bg-border"></div>
        </div>

        <button 
          onClick={signInWithGoogle}
          disabled={loading}
          className="w-full bg-white text-black font-bold py-3 px-6 rounded-xl shadow-lg hover:bg-gray-100 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-3 border border-border"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          {loading 
            ? (language === 'ar' ? 'جاري تسجيل الدخول...' : 'Signing in...') 
            : (language === 'ar' ? 'دخول باستخدام جوجل' : 'Sign in with Google')}
        </button>
      </motion.div>
    </div>
  );
}
