import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiEye,
  FiEyeOff,
  FiUser,
  FiLock,
  FiArrowRight,
  FiAlertCircle,
  FiShield,
  FiActivity,
  FiCpu,
  FiDatabase,
} from 'react-icons/fi';
import LogoImg from '../assets/logos/settle_logo_primary.svg';
import LoginVideo from '../assets/videos/login_screen_vid.mp4';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      const response = await fetch('/api/v1/auth/login/access-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await response.json();
      login(data.access_token, { username: data.username, role: data.role });
      navigate('/');
    } catch {
      setError('Authentication failed. Please check your username and password.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoAccount = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setError('');
  };

  return (
    <main
      className="min-h-screen text-[var(--text)] bg-[var(--background)] selection:bg-[var(--primary)]/20"
      style={{ fontFamily: "'Codec Pro', sans-serif" }}
    >
      <section className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* Left Column — Auth Form */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-20 bg-[var(--background)] relative z-10 border-r border-[var(--glass-border)]">
          {/* Top Brand Bar */}
          <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <img
                src={LogoImg}
                alt="Settle Logo"
                className="h-11 w-11 object-contain shrink-0"
              />
              <div className="flex flex-col font-bold uppercase tracking-tight text-[22px] leading-[0.88] text-[var(--text)]">
                <span>Developer</span>
                <span>Console</span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 border border-[var(--glass-border)] bg-[var(--surface)] text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)] animate-pulse" />
              Gateway Ready
            </div>
          </motion.header>

          {/* Center Form Block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="w-full max-w-md mx-auto my-12"
          >
            <div className="mb-8">
              <span className="inline-block mb-3 text-xs font-mono uppercase tracking-[0.2em] text-[var(--primary)] font-bold">
                &lt;SETTLE // AUTHENTICATION /&gt;
              </span>
              <h1 className="text-4xl sm:text-[42px] font-bold tracking-tight leading-[1.08] text-[var(--text)]">
                Sign in to your cluster
              </h1>
              <p className="mt-3 text-[15px] text-[var(--text-muted)] leading-relaxed">
                Monitor Raft consensus, inspect live payment ledgers, and run chaos simulations.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  key="error-banner"
                  initial={{ opacity: 0, y: -6, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  className="mb-6 flex items-start gap-3 p-3.5 bg-red-500/10 text-red-500 text-sm border border-red-500/25"
                >
                  <FiAlertCircle className="shrink-0 mt-0.5" size={18} />
                  <span className="font-medium leading-snug">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Username */}
              <div>
                <label
                  htmlFor="username-input"
                  className="mb-2 block text-xs font-mono uppercase tracking-widest font-semibold text-[var(--text-muted)]"
                >
                  Username <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <FiUser
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--primary)] transition-colors"
                  />
                  <input
                    id="username-input"
                    type="text"
                    autoComplete="username"
                    placeholder="admin"
                    className="w-full rounded-none border border-[var(--glass-border)] bg-[var(--surface)] text-[var(--text)] pl-11 pr-4 py-3.5 text-base focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/40 transition-all placeholder:text-[var(--text-muted)]/45"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password-input"
                  className="mb-2 block text-xs font-mono uppercase tracking-widest font-semibold text-[var(--text-muted)]"
                >
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <FiLock
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--primary)] transition-colors"
                  />
                  <input
                    id="password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="w-full rounded-none border border-[var(--glass-border)] bg-[var(--surface)] text-[var(--text)] pl-11 pr-12 py-3.5 text-base focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/40 transition-all placeholder:text-[var(--text-muted)]/45"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                disabled={isLoading}
                type="submit"
                className="group mt-2 w-full rounded-none bg-[var(--primary)] hover:brightness-95 active:scale-[0.995] px-6 py-4 text-center text-base font-bold uppercase tracking-wider text-[#0b130d] transition-all disabled:opacity-50 flex items-center justify-center gap-2.5 shadow-[0_8px_24px_-8px_rgba(22,218,66,0.45)]"
              >
                {isLoading ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-[#0b130d]/30 border-t-[#0b130d] animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in to Console</span>
                    <FiArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Dev Quick-Fill Bar */}
            <div className="mt-7 pt-6 border-t border-[var(--glass-border)]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                  Dev Quick Access
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]/70">
                  Local Seeded Roles
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('admin', 'admin123')}
                  className="px-3.5 py-2.5 border border-[var(--glass-border)] bg-[var(--surface)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors text-left"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    Admin
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">
                    Full Chaos & Audit
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('viewer', 'viewer123')}
                  className="px-3.5 py-2.5 border border-[var(--glass-border)] bg-[var(--surface)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors text-left"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    Viewer
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">
                    Read-Only Telemetry
                  </div>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Bottom Footer */}
          <footer className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]/80">
            <span className="flex items-center gap-1.5">
              <FiShield size={13} className="text-[var(--primary)]" />
              JWT Bearer Session
            </span>
            <span>SETTLE Distributed Engine</span>
          </footer>
        </div>

        {/* Right Column — Ambient Video & Architecture Highlights */}
        <div className="lg:col-span-6 xl:col-span-7 relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#0c0f0d] text-white">
          <video
            autoPlay
            loop
            muted
            playsInline
            src={LoginVideo}
            className="absolute inset-0 h-full w-full object-cover opacity-80 scale-[1.01]"
          />

          {/* Layered Gradient Scrim for Crisp Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d0a] via-[#090d0a]/45 to-[#090d0a]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d0a]/55 via-transparent to-transparent" />

          {/* Top-Right Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative z-10 flex items-center justify-end p-10"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-black/50 backdrop-blur-md border border-white/15 text-xs font-mono uppercase tracking-widest text-white/90">
              <span className="h-2 w-2 rounded-full bg-[#16da42]" />
              5-Node Quorum Topology
            </div>
          </motion.div>

          {/* Bottom Showcase Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="relative z-10 p-10 xl:p-14"
          >
            <div className="max-w-xl">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#16da42] font-bold mb-3">
                Fault-Tolerant Payment Infrastructure
              </p>
              <h2 className="text-3xl xl:text-4xl font-bold tracking-tight leading-tight text-white">
                Strong consistency, zero double-charges, real-time observability.
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-2xl">
              <div className="p-4 bg-black/50 backdrop-blur-md border border-white/10">
                <FiCpu className="text-[#16da42] mb-2.5" size={18} />
                <div className="text-xs font-mono uppercase tracking-wider text-white/60">
                  Consensus
                </div>
                <div className="text-sm font-bold text-white mt-0.5">
                  Raft + ZooKeeper
                </div>
              </div>
              <div className="p-4 bg-black/50 backdrop-blur-md border border-white/10">
                <FiDatabase className="text-[#16da42] mb-2.5" size={18} />
                <div className="text-xs font-mono uppercase tracking-wider text-white/60">
                  Storage
                </div>
                <div className="text-sm font-bold text-white mt-0.5">
                  5x Node Ledgers
                </div>
              </div>
              <div className="p-4 bg-black/50 backdrop-blur-md border border-white/10">
                <FiActivity className="text-[#16da42] mb-2.5" size={18} />
                <div className="text-xs font-mono uppercase tracking-wider text-white/60">
                  Telemetry
                </div>
                <div className="text-sm font-bold text-white mt-0.5">
                  OTel · Prom · Loki
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Login;
