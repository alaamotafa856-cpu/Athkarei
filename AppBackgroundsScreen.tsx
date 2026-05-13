import React, { useMemo } from 'react';
import { useStore } from '../store';
import { TopBar } from '../components/TopBar';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';

// A mix of high-quality verified Unsplash images and premium CSS gradients
const BACKGROUNDS = [
  // Beautiful Gradients
  { id: 'grad-1', url: 'linear-gradient(to bottom right, #0f2027, #203a43, #2c5364)', type: 'gradient' },
  { id: 'grad-2', url: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)', type: 'gradient' },
  { id: 'grad-3', url: 'linear-gradient(to bottom, #1a2a6c, #112940)', type: 'gradient' },
  { id: 'grad-4', url: 'linear-gradient(to right, #000428, #004e92)', type: 'gradient' },
  { id: 'grad-5', url: 'linear-gradient(to bottom, #0052D4, #4364F7, #6FB1FC)', type: 'gradient' },
  { id: 'grad-6', url: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', type: 'gradient' },
  { id: 'grad-7', url: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)', type: 'gradient' },
  { id: 'grad-8', url: 'linear-gradient(to bottom right, #43cea2, #185a9d)', type: 'gradient' },
  { id: 'grad-9', url: 'linear-gradient(to right, #1D976C, #93F9B9)', type: 'gradient' },
  { id: 'grad-10', url: 'linear-gradient(to bottom, #0f0c29, #302b63, #24243e)', type: 'gradient' },
  { id: 'grad-11', url: 'linear-gradient(to right, #eb3349, #f45c43)', type: 'gradient' },
  { id: 'grad-12', url: 'linear-gradient(135deg, #870000 0%, #190A05 100%)', type: 'gradient' },
  { id: 'grad-13', url: 'linear-gradient(to bottom, #3E5151, #DECBA4)', type: 'gradient' },
  { id: 'grad-14', url: 'linear-gradient(135deg, #114357 0%, #F29492 100%)', type: 'gradient' },
  { id: 'grad-15', url: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)', type: 'gradient' },
  { id: 'grad-16', url: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', type: 'gradient' },
  { id: 'grad-17', url: 'linear-gradient(to bottom right, #2C3E50, #FD746C)', type: 'gradient' },
  { id: 'grad-18', url: 'linear-gradient(to right, #141E30, #243B55)', type: 'gradient' },
  { id: 'grad-19', url: 'linear-gradient(to bottom, #4CA1AF, #C4E0E5)', type: 'gradient' },
  { id: 'grad-20', url: 'linear-gradient(135deg, #fffbd5 0%, #b20a2c 100%)', type: 'gradient' },
  { id: 'grad-21', url: 'linear-gradient(to right, #c21500, #ffc500)', type: 'gradient' },
  { id: 'grad-22', url: 'linear-gradient(to bottom, #00C9FF, #92FE9D)', type: 'gradient' },
  { id: 'grad-23', url: 'linear-gradient(to bottom right, #FC466B, #3F5EFB)', type: 'gradient' },
  { id: 'grad-24', url: 'linear-gradient(135deg, #3f2b96 0%, #a8c0ff 100%)', type: 'gradient' },
  { id: 'grad-25', url: 'linear-gradient(to right, #4CB8C4, #3CD3AD)', type: 'gradient' },
  { id: 'grad-26', url: 'linear-gradient(to bottom, #1A2980, #26D0CE)', type: 'gradient' },
  { id: 'grad-27', url: 'linear-gradient(135deg, #FF4B2B 0%, #FF416C 100%)', type: 'gradient' },
  { id: 'grad-28', url: 'linear-gradient(to right, #1f4037, #99f2c8)', type: 'gradient' },
  { id: 'grad-29', url: 'linear-gradient(to bottom right, #f857a6, #ff5858)', type: 'gradient' },
  { id: 'grad-30', url: 'linear-gradient(135deg, #e52d27 0%, #b31217 100%)', type: 'gradient' },
  { id: 'grad-31', url: 'linear-gradient(to right, #603813, #b29f94)', type: 'gradient' },
  { id: 'grad-32', url: 'linear-gradient(to bottom, #FBD3E9, #BB377D)', type: 'gradient' },
  { id: 'grad-33', url: 'linear-gradient(to bottom right, #16A085, #F4D03F)', type: 'gradient' },
  { id: 'grad-34', url: 'linear-gradient(135deg, #DCE35B 0%, #45B649 100%)', type: 'gradient' },
  { id: 'grad-35', url: 'linear-gradient(to right, #2b5876, #4e4376)', type: 'gradient' },
  { id: 'grad-36', url: 'radial-gradient(circle at center, #243B55 0%, #141E30 100%)', type: 'gradient' },
  { id: 'grad-37', url: 'radial-gradient(circle at top right, #9D50BB 0%, #6E48AA 100%)', type: 'gradient' },
  { id: 'grad-38', url: 'radial-gradient(circle at bottom left, #7474BF 0%, #348AC7 100%)', type: 'gradient' },
  { id: 'grad-39', url: 'radial-gradient(circle at center, #B24592 0%, #F15F79 100%)', type: 'gradient' },
  { id: 'grad-40', url: 'radial-gradient(circle at top left, #C02425 0%, #F0CB35 100%)', type: 'gradient' },
  { id: 'grad-41', url: 'linear-gradient(to top, #09203f 0%, #537895 100%)', type: 'gradient' },
  { id: 'grad-42', url: 'linear-gradient(to top, #1e3c72 0%, #1e3c72 1%, #2a5298 100%)', type: 'gradient' },
  { id: 'grad-43', url: 'linear-gradient(45deg, #8baaaa 0%, #ae8b9c 100%)', type: 'gradient' },
  { id: 'grad-44', url: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', type: 'gradient' },
  { id: 'grad-45', url: 'linear-gradient(to right, #43e97b 0%, #38f9d7 100%)', type: 'gradient' },
  
  // Real Images (Working Unsplash IDs)
  { id: 'img-2', url: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-3', url: 'https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-5', url: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-10', url: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-13', url: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-15', url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-16', url: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-17', url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-20', url: 'https://images.unsplash.com/photo-1534214526114-0ea4d47b04f2?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-22', url: 'https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-23', url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-24', url: 'https://images.unsplash.com/photo-1516617442634-75371039cb3a?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-25', url: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=800&q=80', type: 'image' },
  { id: 'img-26', url: 'https://images.unsplash.com/photo-1505322022379-7c3353ee6291?auto=format&fit=crop&w=800&q=80', type: 'image' },

  // Beautiful SVG Patterns
  { id: 'pat-1', url: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"), linear-gradient(to right, #114357, #F29492)', type: 'gradient' },
  { id: 'pat-2', url: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, #141e30 0%, #243b55 100%)', type: 'gradient' },
  { id: 'pat-3', url: 'url("data:image/svg+xml,%3Csvg width=\'52\' height=\'26\' viewBox=\'0 0 52 26\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z\' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E"), linear-gradient(to right, #0F2027, #203A43, #2C5364)', type: 'gradient' },
  { id: 'pat-4', url: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2v-2h2v2h2v-2h2v2h2v-2h2v2h2v-2h2v2h2v-2h2v2h2v-2h2v2h2v2h-2v2h2v2h-2v2h2v2h-2v2h2v2h-2v2h2v2h-2v2h2v2h-2v2h2v2h-2v2h2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2H20v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2h-2v2h-2v-2H0v-2h20v-2H0v-2h20v-2H0v-2h20v-2H0v-2h20v-2H0v-2h20v-2H0v-2h20v-2H0v-2h20v-2z\' fill=\'%23ffffff\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E"), linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', type: 'gradient' },
  { id: 'pat-5', url: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 80 80\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath fill-rule=\'evenodd\' d=\'M0 0h40v40H0V0zm40 40h40v40H40V40zm0-40h2l-2 2V0zm0 4l4-4h2l-6 6V4zm0 4l8-8h2L40 10V8zm0 4L52 0h2L40 14v-2zm0 4L56 0h2L40 18v-2zm0 4L60 0h2L40 22v-2zm0 4L64 0h2L40 26v-2zm0 4L68 0h2L40 30v-2zm0 4L72 0h2L40 34v-2zm0 4L76 0h2L40 38v-2zm0 4L80 0v2L42 40h-2zm4 0L80 4v2L46 40h-2zm4 0L80 8v2L50 40h-2zm4 0l28-28v2L54 40h-2zm4 0l24-24v2L58 40h-2zm4 0l20-20v2L62 40h-2zm4 0l16-16v2L66 40h-2zm4 0l12-12v2L70 40h-2zm4 0l8-8v2l-6 6h-2zm4 0l4-4v2l-2 2h-2z\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(to right, #4CB8C4, #3CD3AD)', type: 'gradient' },
  { id: 'pat-6', url: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'40\'/%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'30\'/%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'20\'/%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'10\'/%3E%3C/g%3E%3C/svg%3E"), radial-gradient(circle at center, #243B55 0%, #141E30 100%)', type: 'gradient' },
];

export function AppBackgroundsScreen() {
  const language = useStore(s => s.language);
  const appBackground = useStore(s => s.appBackground);
  const setAppBackground = useStore(s => s.setAppBackground);

  return (
    <div className="flex flex-col flex-1 h-full pb-20 overflow-y-auto">
      <TopBar 
        title={language === 'ar' ? 'خلفيات التطبيق' : 'App Backgrounds'} 
        subTitle={language === 'ar' ? 'اختر خلفية لتخصيص مظهر التطبيق' : 'Choose a background to personalize the app'} 
      />
      
      <div className="p-4 flex flex-col gap-4 max-w-2xl mx-auto w-full">
        {/* Reset Option */}
        <button
          onClick={() => setAppBackground(null)}
          className={`p-4 rounded-2xl border flex items-center justify-between transition-colors ${
            appBackground === null 
              ? 'bg-gold/20 border-gold shadow-md' 
              : 'bg-mid/50 border-border hover:bg-mid'
          }`}
        >
          <span className="font-bold text-text">
            {language === 'ar' ? 'الخلفية الافتراضية (بدون صورة)' : 'Default Background (No Image)'}
          </span>
          {appBackground === null && (
            <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-dark">
              <Check size={14} />
            </div>
          )}
        </button>

        {/* Background Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {BACKGROUNDS.map((bg, idx) => {
            const isSelected = appBackground === bg.url;
            return (
              <motion.div
                key={bg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setAppBackground(bg.url)}
                className={`relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer group shadow-sm transition-all ${
                  isSelected ? 'ring-4 ring-gold' : 'hover:ring-2 hover:ring-gold/50'
                }`}
              >
                {bg.type === 'image' ? (
                  <img 
                    src={bg.url} 
                    alt="Background" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div 
                    className="w-full h-full transition-transform duration-500 group-hover:scale-110" 
                    style={{ background: bg.url }} 
                  />
                )}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                
                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-600 shadow-xl">
                      <Check size={24} strokeWidth={3} />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
