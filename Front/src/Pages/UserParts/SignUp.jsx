import { useState } from "react";
import { BUTTON, INPUT, LABEL } from "../../Parts/InputStyle";
import { Link } from "react-router";
import { motion } from "framer-motion";
function SignUp(){
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')
    return(
        <section className="max-w-full min-h-screen flex items-center justify-center bg-gray-50">
            <motion.div
            initial={{opacity:0, x:-40}}
            animate={{opacity:1, x:0}}
            exit={{opacity:0, x:40}}
            transition={{duration:0.7, ease:"easeInOut"}} id="sign"
            className="max-w-175 w-full flex overflow-hidden border-gray-400 rounded-[22px] shadow-2xl  ">

                {/* Left */}
                <div className="w-56 flex flex-col items-center justify-center gap-4 px-7 py-10 relative overflow-hidden" 
                style={{background:'linear-gradient(160deg, #1a1a2e 0%, #16213e 45%, #0f3460 100%)'}}>
                    <h1 className="text-[#e8edf8] font-bold text-center">Continue with people <br /> that matter</h1>
                   <ul className="w-full flex flex-col gap-2.5 z-10">
            {['Share moments in real time','Private & group messaging','Discover trending topics'].map(f => (
              <li key={f} className="flex items-center gap-2 text-[11.5px] text-[rgba(200,215,245,0.7)]">
                <span className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: 'linear-gradient(135deg,#5b8dee,#9b59f5)' }}/>
                {f}
              </li>
            ))}
          </ul>
                    
                        <p className="w-full text-center text-sm text-[#e8edf8]">Already have an account?</p>
                        <Link to={'/signin'} className="py-1 px-4 cursor-pointer rounded-md text-xs text-[#e8edf8] border border-gray-200 my-2 hover:bg-gray-500/10 transition-colors duration-200 hover:border-gray-200/80 hover:text-gray-100/70">Sign In Now</Link>
                    {/* </div> */}
                    <div className="fold-crease" />
                <div className="fold-corner " />
                </div>
                
                {/* Right */}
                <div className="w-flex flex-1 flex-col bg-white flex justify-center px-7 py-10 relative overflow-hidden">
                    {/* Hder */}
                    <div className=" grid gap-y-2">
                        {/* Logo */}
                        <div className="flex justify-left gap-1.5">
                            <div className="text-center items-center flex justify-center rounded-full w-8 h-8 
                            bg-[linear-gradient(135deg,#5b8dee,#9b59f5)]">
                                <h1 className="text-xs font-bold text-gray-50 animate-bounce">Live</h1>
                            </div>
                            <span className="font-bold text-base tracking-tight">Bannu</span>
                        </div>
                            <h2 className="font-bold text-2xl tracking-tight">Welcome Dear!</h2>
                            <p className="text-gray-500 text-sm mb-2">Join us to have more fun together.</p>    
                    </div>
                    {/* FORM */}
                    <div className="grid gap-y-3 w-full">
                        {/* DIrect signup */}
                    <div className="flex gap-2 mb-2">
                        {['Google','Facebook', 'X'].map((it,idx)=>(
                            // <div key={idx} className="">
                            <button id={idx} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-gray-500 border border-gray-400 rounded-[10px] hover:bg-gray-50 transition-colors cursor-pointer" >
                                {it}
                            </button>
                                // </div>
                            ))}
                        </div>
                 {/* Layer */}

              <div className="flex items-center gap-2.5 mb-4">
            <hr className="flex-1 border-t border-gray-400" />
            <span className="text-[11px] text-gray-400 whitespace-nowrap">or </span>
            <hr className="flex-1 border-t border-gray-400" />
          </div>
          {/* FORM  */}
          <form className="grid gap-y-2" >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div className="grid gap-2">
                                <LABEL lblFor={'name'} lblName={'Name'}/>
                                <INPUT type={'text'} id={'name'} placeholder={'Enter your name'} req={'required'}
                                value={name} onChange={(a)=> setName(a.target.value)}/>
                            </div>
                            <div className="grid gap-2">
                                <LABEL lblFor={'email'} lblName={'Email'}/>
                                <INPUT type={'email'} id={'email'} placeholder={'Enter your email'} req={'required'}
                                value={email} onChange={(a)=> setEmail(a.target.value)}/>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div className="grid gap-2">
                                <LABEL lblFor={'Phone'} lblName={'Phone No'}/>
                                <INPUT type={'text'} id={'Phone'} placeholder={'Enter your Phone'} req={'required'}
                                value={phone} onChange={(a)=> setPhone(a.target.value)}/>
                            </div>
                            <div className="grid gap-2">
                                <LABEL lblFor={'password'} lblName={'Password'}/>
                                <INPUT type={'password'} id={'password'} placeholder={'Enter your password'} req={'required'}
                                value={password} onChange={(a)=> setPassword(a.target.value)}/>
                            </div>
                        </div>
                        </form>
                <BUTTON btnName={'Sign Up'} />
                    </div>
                    {/* <div className="fold-crease" />
                <div className="fold-corner " /> */}
                </div>
                
            </motion.div>
        </section>
    )
}
export default SignUp;