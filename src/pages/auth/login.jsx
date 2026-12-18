import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  Loader2, 
  School,
  ArrowRight
} from 'lucide-react';

import { authService } from '../../services/authService';

export const Loginjilc = () => {
  const navigate = useNavigate();

  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const response = await authService.login(loginUsername, loginPassword);
      
      if (response.token) {
        localStorage.setItem("access_token", response.token);
      }
      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }

      const rol = response.user?.rol;

      // REDIRECCIÓN SEGÚN LOS ROLES DE POSTGRESQL
      if (rol === 'ADMINISTRADOR') {
        navigate('/admin');
      } else if (rol === 'DOCENTE_ACOMPANANTE') {
        navigate('/docente-acompanante');
      } else if (rol === 'DOCENTE_GUIA') {
        navigate('/docente-guia');
      } else if (rol === 'ESTUDIANTE') {
        navigate('/estudiante');
      } else {
        setLoginError('Rol de usuario no reconocido en el sistema.');
      }
    } catch (err) {
      setLoginError(err.message || 'Credenciales inválidas o error de conexión.');
    } finally {
      setLoginLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7F5EF] via-[#F2F0EA] to-[#EAE6DA] p-4 font-sans selection:bg-[#8C731A] selection:text-white">
      
      {/* ESTILOS DE AUTOCOMPLETADO Y FORMA ORGÁNICA DE GOTA (SOFT GLASS) */}
      <style>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus, 
        input:-webkit-autofill:active {
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: #2b241c !important;
          transition: background-color 5000s ease-in-out 0s !important;
          background-color: transparent !important;
        }

        .dot-pattern-light {
          background-image: radial-gradient(rgba(128, 27, 40, 0.08) 1.2px, transparent 1.2px);
          background-size: 24px 24px;
        }

        .glass-drop-main {
          border-radius: 47% 53% 43% 57% / 50% 46% 54% 50%;
          box-shadow:
            inset 20px 20px 30px rgba(140, 115, 26, 0.07),
            20px 30px 40px rgba(128, 27, 40, 0.12),
            25px 35px 50px rgba(0, 0, 0, 0.06),
            inset -20px -20px 30px rgba(255, 255, 255, 0.95);
        }

        .glass-drop-gold {
          border-radius: 56% 44% 52% 48% / 44% 54% 46% 56%;
          box-shadow:
            inset 8px 8px 14px rgba(140, 115, 26, 0.45),
            12px 18px 25px rgba(140, 115, 26, 0.25),
            inset -8px -8px 14px rgba(255, 248, 210, 0.65);
        }

        .glass-drop-guindo {
          border-radius: 46% 54% 49% 51% / 54% 43% 57% 46%;
          box-shadow:
            inset 10px 10px 18px rgba(128, 27, 40, 0.45),
            15px 22px 28px rgba(128, 27, 40, 0.28),
            inset -10px -10px 16px rgba(255, 190, 200, 0.5);
        }

        .glass-input {
          box-shadow:
            inset 2px 3px 6px rgba(0, 0, 0, 0.07),
            inset -2px -2px 5px rgba(255, 255, 255, 0.9),
            0 4px 10px rgba(140, 115, 26, 0.05);
        }
      `}</style>

      {/* --- FONDO DE MALLA DE PUNTOS SUAVE --- */}
      <div className="absolute inset-0 dot-pattern-light opacity-80 pointer-events-none" />

      {/* --- ONDAS DE COLOR INSTITUCIONALES MÁS CLARAS --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Guindo suave (Inferior Izquierda) */}
        <div className="absolute -bottom-32 -left-24 h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-[#801B28]/25 via-[#801B28]/10 to-transparent blur-[110px] animate-[pulse_7s_ease-in-out_infinite]" />
        
        {/* Dorado suave (Superior Derecha) */}
        <div className="absolute -top-32 -right-24 h-[560px] w-[560px] rounded-full bg-gradient-to-bl from-[#C5A538]/30 via-[#8C731A]/12 to-transparent blur-[120px] animate-[pulse_9s_ease-in-out_infinite]" />
        
        {/* Verde suave (Centro) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#6B9E1E]/12 blur-[130px]" />
      </div>

      {/* --- ESCENA PRINCIPAL (GOTA CENTRAL + BURBUJAS FLOTANTES) --- */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">

        {/* --- CONTENEDOR GOTA DE VIDRIO (MAIN SIGN IN) --- */}
        <div className="glass-drop-main relative flex h-[480px] w-[92vw] max-w-[480px] sm:h-[520px] sm:w-[520px] flex-col items-center justify-center bg-white/55 p-8 sm:p-12 backdrop-blur-2xl border border-white/80 transition-all duration-500 hover:rounded-[50%]">
          
          {/* REFLEJOS ESPECULARES TIPO GOTA DE AGUA */}
          <div className="pointer-events-none absolute top-[11%] left-[18%] h-10 w-10 rounded-full bg-white/90 blur-[1px]" />
          <div className="pointer-events-none absolute top-[19%] left-[14%] h-4 w-4 rounded-full bg-white/85" />

          <div className="w-full max-w-[300px] sm:max-w-[320px] flex flex-col items-center text-center">
            
            {/* LOGO INSTITUCIONAL */}
            <div className="mb-2 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-3xl bg-white/75 p-2.5 backdrop-blur-md border border-white shadow-[0_10px_25px_rgba(140,115,26,0.18)] transition-transform hover:scale-105 duration-300">
              <img 
                src="/logo_jilc.png" 
                alt="Escudo" 
                className="h-full w-full object-contain filter drop-shadow-sm"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden h-full w-full items-center justify-center text-[#8C731A]">
                <School size={42} />
              </div>
            </div>

            {/* TÍTULO Y SUBTÍTULO */}
            <h2 className="text-2xl sm:text-3xl font-black tracking-wide text-[#2C2124] mt-1">
              LOGIN
            </h2>
            <span className="text-[10px] font-mono font-extrabold tracking-widest text-[#8C731A] uppercase mb-4 block">
              JILC • ACTAS
            </span>

            {/* ALERTA DE ERROR */}
            {loginError && (
              <div className="mb-3 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#801B28]/15 p-2.5 text-[11px] text-[#801B28] border border-[#801B28]/30 animate-in fade-in">
                <AlertCircle size={15} className="shrink-0 text-[#801B28]" />
                <span className="font-semibold truncate">{loginError}</span>
              </div>
            )}

            {/* FORMULARIO CÁPSULA SOFT GLASS */}
            <form onSubmit={handleLogin} className="w-full space-y-3.5">
              
              {/* INPUT USUARIO / C.I. */}
              <div className="glass-input relative flex items-center rounded-full bg-white/65 border border-white/80 focus-within:border-[#8C731A]/70 focus-within:bg-white/90 focus-within:ring-2 focus-within:ring-[#8C731A]/25 transition-all">
                <input 
                  type="text" 
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder="Username / C.I." 
                  className="w-full bg-transparent pl-5 pr-11 py-3 text-xs font-semibold text-[#2C2124] outline-none placeholder:text-[#7A6F63] placeholder:font-normal"
                />
                <User size={17} className="absolute right-4 text-[#8C731A]/80 pointer-events-none" />
              </div>

              {/* INPUT CONTRASEÑA */}
              <div className="glass-input relative flex items-center rounded-full bg-white/65 border border-white/80 focus-within:border-[#8C731A]/70 focus-within:bg-white/90 focus-within:ring-2 focus-within:ring-[#8C731A]/25 transition-all">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Password" 
                  className="w-full bg-transparent pl-5 pr-11 py-3 text-xs font-semibold text-[#2C2124] outline-none placeholder:text-[#7A6F63] placeholder:font-normal"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-[#8C731A]/80 hover:text-[#801B28] focus:outline-none transition-colors cursor-pointer"
                  tabIndex="-1"
                >
                  {showPassword ? <EyeOff size={17} /> : <Lock size={17} />}
                </button>
              </div>

              {/* BOTÓN SUBMIT */}
              <button 
                type="submit"
                disabled={loginLoading}
                className="mt-2 mx-auto flex w-4/5 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A58924] to-[#9E2535] py-3 text-xs font-extrabold tracking-widest text-white shadow-[0_12px_24px_-6px_rgba(128,27,40,0.45)] hover:shadow-[0_16px_28px_-6px_rgba(140,115,26,0.5)] hover:brightness-105 active:scale-[0.97] transition-all disabled:opacity-70 cursor-pointer uppercase border border-white/30"
              >
                {loginLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                ) : (
                  <>
                    <span>LOGIN</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>

            </form>

          </div>
        </div>

        {/* --- BURBUJAS FLOTANTES LATERALES (ESTILO DE LA IMAGEN) --- */}
        <div className="flex lg:flex-col items-center justify-center gap-5 lg:gap-7">
          
          {/* Burbuja Dorada */}
          <div className="glass-drop-gold relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center bg-gradient-to-br from-[#C5A538] to-[#8C731A] text-white text-center p-3 transition-transform duration-300 hover:scale-105 cursor-pointer">
            <div className="pointer-events-none absolute top-3.5 left-4 h-3.5 w-3.5 rounded-full bg-white/70" />
            <span className="text-[11px] font-extrabold tracking-wide leading-tight drop-shadow-sm">
              JILC<br />2026
            </span>
          </div>

          {/* Burbuja Guindo */}
          <div className="glass-drop-guindo relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center bg-gradient-to-br from-[#A62839] to-[#801B28] text-white text-center p-3 transition-transform duration-300 hover:scale-105 cursor-pointer lg:ml-6">
            <div className="pointer-events-none absolute top-4 left-5 h-4 w-4 rounded-full bg-white/65" />
            <span className="text-[11px] font-extrabold tracking-wide leading-tight drop-shadow-sm">
              Gestión<br />ACTAS
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Loginjilc;