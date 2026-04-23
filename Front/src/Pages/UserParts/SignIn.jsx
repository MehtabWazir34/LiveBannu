import { useState } from "react";
import { BUTTON, INPUT, LABEL } from "../../Parts/InputStyle";

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = () => {
    // your sign-in logic here
  };

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-175 flex rounded-[22px] overflow-hidden shadow-2xl border border-gray-100">

        {/* Left — Form */}
        <div className="flex-1 bg-white px-9 py-11 flex flex-col justify-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-[9px] flex items-center justify-center"
            //   style={{ background: 'linear-gradient(135deg, #5b8dee, #9b59f5)' }}
            >
              <span className="text-white text-xs font-bold">V</span>
            </div>
            <span className="font-bold text-base tracking-tight" >Vibe</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight mb-1">Welcome back!</h1>
          <p className="text-sm text-gray-400 mb-7">Hope you had a nice break. Sign in to continue.</p>

          {/* Social buttons */}
          <div className="flex gap-2 mb-4">
            {['Google', 'Facebook', 'X'].map(name => (
              <button key={name}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-gray-500 border border-gray-200 rounded-[10px] hover:bg-gray-50 transition-colors">
                {name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 mb-4">
            <hr className="flex-1 border-t border-gray-100" />
            <span className="text-[11px] text-gray-300 whitespace-nowrap">or sign in with email</span>
            <hr className="flex-1 border-t border-gray-100" />
          </div>

          <div className="grid gap-y-3">
            <div className="grid gap-y-1.5">
              <LABEL lblFor="email" lblName="Email" />
              <INPUT id="email" type="email" placeholder="your@gmail.com"
                req="required" value={email} onChange={a => setEmail(a.target.value)} />
            </div>
            <div className="grid gap-y-1.5">
              <div className="flex justify-between items-center">
                <LABEL lblFor="password" lblName="Password" />
                <a href="#" className="text-xs text-blue-400">Forgot password?</a>
              </div>
              <INPUT id="password" type="password" placeholder="••••••••"
                req="required" value={password} onChange={a => setPassword(a.target.value)} />
            </div>
          </div>

          <div className="mt-5">
            <BUTTON btnName="Sign In" onClick={handleSignIn} />
          </div>
          <p className="text-center text-xs text-gray-400 mt-4">
            Don't have an account?{' '}
            <a href="#" className="text-blue-400 font-semibold">Sign up now</a>
          </p>
        </div>

        {/* Right — Accent Panel */}
        <div className="w-56 flex flex-col items-center justify-center gap-4 px-7 py-10 relative overflow-hidden"
          style={{ background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 45%, #0f3460 100%)' }}>
          <p className="text-[17px] font-bold text-center text-[#e8edf8] z-10 leading-snug">
            Connect with people<br />that matter.
          </p>
          <ul className="w-full flex flex-col gap-2.5 z-10">
            {['Share moments in real time','Private & group messaging','Discover trending topics'].map(f => (
              <li key={f} className="flex items-center gap-2 text-[11.5px] text-[rgba(200,215,245,0.7)]">
                <span className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: 'linear-gradient(135deg,#5b8dee,#9b59f5)' }}/>
                {f}
              </li>
            ))}
          </ul>
          <button className="z-10 text-[#e8edf8] text-[13px] font-semibold px-5 py-2.5 rounded-[11px] transition-colors"
            style={{ background: 'rgba(255,255,255,0.1)', border: '0.5px solid rgba(255,255,255,0.2)' }}>
            Create Account
          </button>
        </div>

      </div>
    </section>
  );
}

export default SignIn;