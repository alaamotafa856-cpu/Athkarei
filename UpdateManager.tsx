import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { useStore } from '../store';
import { DownloadCloud } from 'lucide-react';

export function UpdateManager() {
  const language = useStore(s => s.language);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updateData, setUpdateData] = useState<any>(null);

  useEffect(() => {
    const configRef = doc(db, 'app_config', 'main');
    
    const unsubscribe = onSnapshot(configRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const currentVersion = parseInt(localStorage.getItem('appBuildVersion') || '1', 10);
        
        if (data.latestVersion > currentVersion) {
          setUpdateData(data);
          setUpdateAvailable(true);
        }
      }
    }, (error) => {
      console.error("UpdateManager observer error:", error);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdate = () => {
    if (updateData?.latestVersion) {
      localStorage.setItem('appBuildVersion', updateData.latestVersion.toString());
    }
    window.location.reload();
  };

  if (!updateAvailable) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-[100] p-4 pointer-events-none"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="max-w-md mx-auto bg-card rounded-[2rem] p-6 shadow-2xl border border-gold/30 flex flex-col gap-4 pointer-events-auto">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold flex-shrink-0">
               <DownloadCloud size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg font-['Cairo'] text-foreground">
                {language === 'ar' ? 'تحديث جديد متاح' : 'New Update Available'}
              </h3>
              <p className="text-sm text-muted-foreground font-['Cairo']">
                {language === 'ar' 
                  ? updateData?.updateMessageAR || 'تم إطلاق نسخة جديدة من التطبيق. يرجى التحديث للحصول على أحدث الميزات.'
                  : updateData?.updateMessageEN || 'A new version of the app is available. Please update.'}
              </p>
              <div className="mt-1 text-xs text-gold/80 font-mono">v{updateData?.latestVersionString}</div>
            </div>
          </div>
          <button 
            onClick={handleUpdate}
            className="w-full bg-gold text-dark font-bold font-['Cairo'] py-3 rounded-xl shadow-md hover:bg-gold/80 hover:scale-[1.02] active:scale-95 transition-all text-center"
          >
            {language === 'ar' ? 'تحديث الآن' : 'Update Now'}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
