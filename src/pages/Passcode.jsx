import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Passcode = () => {
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);


  const navigate = useNavigate();

  const handelSubmit = (e) => {
    e.preventDefault();
    if (!passcode) {
      toast.error('Passcode Required!');
      return;
    }
    if (passcode === '3102026') {
      toast.success('Successfully');
      navigate('/dashboard');
    } else {
      toast.warning('Passcode Wrong!');
    
      setPasscode('');
      
    }
  };

  return (
    <div className="relative min-h-screen bg-[#06070D] flex items-center justify-center p-4 overflow-hidden font-sans select-none">
      
      {/* -------------------------------------------
          ENHANCED ACTIVE BACKGROUND ANIMATIONS
      --------------------------------------------- */}
      <style>
        {`
          @keyframes floatAndPulse {
            0% { transform: translateY(120vh) scale(1) rotate(0deg); opacity: 0.2; }
            30% { opacity: 0.6; filter: blur(60px); }
            50% { transform: translateY(50vh) scale(1.6) rotate(180deg); opacity: 0.4; filter: blur(40px); }
            70% { opacity: 0.7; }
            100% { transform: translateY(-20vh) scale(0.9) rotate(360deg); opacity: 0; }
          }
          
          .dynamic-orb {
            position: absolute;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: floatAndPulse infinite linear;
            z-index: 1;
            mix-blend-mode: screen;
          }
          
          .orb-rose { 
            width: 250px; height: 250px; 
            background: linear-gradient(135deg, #FF2E93 0%, #FF8EA1 100%); 
            left: 5%; animation-duration: 14s; filter: blur(50px);
          }
          .orb-purple { 
            width: 320px; height: 320px; 
            background: linear-gradient(135deg, #9D4EDD 0%, #5A189A 100%); 
            left: 35%; animation-duration: 19s; animation-delay: 2s; filter: blur(60px);
          }
          .orb-cyan { 
            width: 200px; height: 200px; 
            background: linear-gradient(135deg, #00F5D4 0%, #00BBF9 100%); 
            left: 70%; animation-duration: 16s; animation-delay: 4s; filter: blur(45px);
          }
          .orb-soft {
            width: 280px; height: 280px;
            background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
            left: 20%; animation-duration: 22s; animation-delay: 7s; filter: blur(55px);
          }

          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-8px); }
            40%, 80% { transform: translateX(8px); }
          }
          .shake-input { animation: shake 0.4s ease-in-out; }
        `}
      </style>

      {/* High-Visibility Floating Orbs */}
      <div className="dynamic-orb orb-rose"></div>
      <div className="dynamic-orb orb-purple"></div>
      <div className="dynamic-orb orb-cyan"></div>
      <div className="dynamic-orb orb-soft"></div>

      {/* Ambient Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] z-0" />

      {/* -------------------------------------------
          MAIN DESIGN CARD CONTAINER
      --------------------------------------------- */}
      <div className={`w-full max-w-sm bg-[#111322]/60 backdrop-blur-[6px] border border-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10 text-center transition-all duration-30`}>
        
        {/* Modern Glowing Heart Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400 p-[1.5px] shadow-[0_0_20px_rgba(244,63,94,0.3)]">
            <div className="w-full h-full bg-[#fff] rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 text-rose-400 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Header Texts */}
        <h1 className="text-2xl font-semibold tracking-wide text-white mb-2">
          Only For You
        </h1>
        <p className="text-[13px] text-slate-400 max-w-[240px] mx-auto leading-relaxed mb-8 font-light">
         Enter Your verify passcode?
        </p>

        {/* Input Form Section */}
        <form className="space-y-6" onSubmit={handelSubmit}>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              maxLength="7"
              pattern="\d*"
              inputMode="numeric"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••"
              className={'w-full text-center text-2xl tracking-[0.4em] font-bold py-4 pl-12 pr-12 bg-[#06070D]/80 rounded-2xl border transition-all text-white placeholder:text-white/10'}
            />

            {/* Show / Hide Toggle Button */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
            >
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>

          {/* Unlock Submit Button */}
          <button
            type="submit"
            disabled={passcode.length !== 7}
            className="w-full py-3.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 hover:opacity-95 text-white font-medium rounded-xl shadow-[0_4px_20px_rgba(244,63,94,0.3)] active:scale-[0.98] disabled:opacity-30 disabled:scale-100 transition-all text-sm tracking-wide"
          >
            Enter Our World
          </button>
        </form>

        {/* Footer Note */}
        <p className="text-[11px] text-slate-500 tracking-wider mt-8 font-light">
          Created with endless love 🤍
        </p>
      </div>
    </div>
  );
};

export default Passcode;