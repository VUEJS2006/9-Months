import React from 'react';
import { useNavigate } from 'react-router-dom';
import date3 from "../assets/d-3.jpg";
import date4 from "../assets/d-4.jpg";
import date5 from "../assets/d-5.jpg";
import date6 from "../assets/d-6.jpg";

const Gallery = () => {
    const navigate = useNavigate();

    // စာနဲ့ပုံကို တွဲလျက် Compact ဖြစ်အောင် စုစည်းလိုက်တဲ့ Data Structure
    const galleryItems = [
        { 
            title: 'Photo Booth Date', 
            desc: 'ချစ်စရာ ပုံလေးတွေ တူတူသွားရိုက်ကြတာလေး', 
            url: date3, 
            caption: 'ပင်လယ် ဓားပြချစ်သူတွေ‌ပေါ့' 
        },
        { 
            title: 'Pagoda Date', 
            desc: 'မောင့်ဘဝမှာ ပထမဆုံး အကြိမ်ဘုရား တူတူဖူးတာလေး', 
            url: date4, 
            caption: 'first pagoda date with my ma am' 
        },
        { 
            title: 'Jo Jo Date', 
            desc: 'jo jo ကို 12/ နဲ့ 1/ တူတူပေါင်းစားဖြစ်တာလေး', 
            url: date5, 
            caption: 'food date ‌လေးပေါ့' 
        },
        { 
            title: 'Thingyan Date', 
            desc: 'မြန်မာ့ ရိုးရာ Thingyan ပွဲ အတတ်နေ့ Sule မှာ Dateခဲ့တာလေး', 
            url: date6, 
            caption: 'ဒါကလည်း မောင်ရဲ့ first time လေးပေါ့' 
        },
    ];

    return (
        <div className="min-h-screen bg-[#06070D] p-4 pb-20 font-sans text-white select-none overflow-x-hidden">

            {/* Smooth Animation Styles */}
            <style>
                {`
          @keyframes cardReveal {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-card { animation: cardReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        `}
            </style>

            {/* Back Button */}
            <button
                onClick={() => navigate('/dashboard')}
                className="mt-2 mb-6 flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-white/5 px-3 py-2 rounded-xl border border-white/5 transition-all active:scale-95"
            >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
                Back
            </button>

            {/* Header Title */}
            <div className="text-center mb-8 animate-card" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-2xl font-bold tracking-wide">Our Gallery ✨</h1>
                <p className="text-[10px] text-slate-500 tracking-widest uppercase mt-1">Beautiful Memories together</p>
            </div>

            {/* Modern Compact Gallery Stack */}
            <div className="max-w-[340px] mx-auto space-y-8">
                {galleryItems.map((item, index) => (
                    <div 
                        key={index} 
                        className="animate-card bg-[#111322] border border-white/10 p-4 rounded-[2rem] shadow-2xl space-y-4"
                        style={{ animationDelay: `${(index + 1) * 0.2}s` }}
                    >
                        {/* Image Box - (ရှည်ရှည်သွယ်သွယ် ဖြစ်စေမယ့် aspect-[4/5]) */}
                        <div className="w-full aspect-[4/5] bg-[#06070D] rounded-2xl overflow-hidden border border-white/5">
                            <img 
                                src={item.url} 
                                alt={item.title} 
                                className="w-full h-full object-cover opacity-95 hover:scale-105 transition-transform duration-500" 
                            />
                        </div>

                        {/* Image Caption Note */}
                        <p className="text-[10px] text-slate-500 font-mono text-center tracking-wide border-b border-white/5 pb-2">
                            {item.caption}
                        </p>

                        {/* Text Content Area Inside the Card (မပုတော့ဘဲ သပ်သပ်ရပ်ရပ်လေး ဖြစ်သွားစေရန်) */}
                        <div className="text-center space-y-1 px-1 py-1">
                            <h2 className="text-[15px] font-semibold text-pink-400 tracking-wide">
                                {item.title}
                            </h2>
                            <p className="text-[12px] text-slate-300 leading-relaxed font-light">
                                "{item.desc}"
                            </p>
                        </div>
                        
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;