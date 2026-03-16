import React, { useState } from 'react';

const AuthLayout = ({ mode = 'login', onToggleMode, onAuthenticated }) => {
    const isLogin = mode === 'login';
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);

        // Simulate short loading so spinner is visible,
        // then let the parent mark the user as authenticated.
        setTimeout(() => {
            if (onAuthenticated) {
                onAuthenticated();
            }
            setIsSubmitting(false);
        }, 900);
    };

    return (
        <div className="min-h-screen w-full bg-[#050816] relative overflow-hidden text-white font-sans">
            {/* Background gradients */}
            <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
            >
                <div className="absolute -top-40 -right-32 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="absolute bottom-[-180px] -left-20 w-[420px] h-[420px] rounded-full bg-indigo-600/25 blur-3xl" />

                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-[0.15]">
                    <div
                        className="w-full h-full"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                </div>
            </div>

            {/* Top navigation / brand */}
            <header className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_32px_rgba(6,182,212,0.45)]">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-lg bg-cyan-400 text-xs font-black tracking-tight text-slate-950">
                            CG
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold tracking-tight">
                            CodeGuardian
                        </span>
                        <span className="text-[11px] text-slate-400">
                            Secure your codebase, automatically.
                        </span>
                    </div>
                </div>

                <div className="hidden text-xs md:flex items-center gap-3 text-slate-400">
                    <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-medium">Zero-trust auth active</span>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="relative z-10 flex min-h-[calc(100vh-72px)] items-center justify-center px-4 pb-10 pt-4 md:px-8">
                <div className="flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-stretch">
                    {/* Left side: marketing / hero copy */}
                    <section className="w-full max-w-xl text-center md:text-left">
                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-100 mb-4">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-300 animate-ping" />
                            <span className="uppercase tracking-[0.16em]">
                                Guardrail-ready • DevSecOps-first
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
                            {isLogin ? 'Welcome back, Guardian.' : 'Create your CodeGuardian account.'}
                        </h1>
                        <p className="text-sm md:text-base text-slate-300 mb-6 max-w-md md:max-w-lg">
                            {isLogin
                                ? 'Sign in to review code, detect secrets, and block vulnerabilities before they ever hit production.'
                                : 'Spin up a secure workspace for your repositories with continuous code scanning, secret detection, and supply-chain protection.'}
                        </p>

                        <div className="hidden md:flex flex-wrap items-center gap-4 text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                SOC2-ready infrastructure
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                                No source code stored
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                                Developer-first workflows
                            </span>
                        </div>
                    </section>

                    {/* Right side: auth card */}
                    <section className="w-full max-w-md">
                        <div className="relative">
                            {/* Glow ring */}
                            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-cyan-400/50 via-transparent to-indigo-600/70 opacity-70 blur-xl" />

                            <div className="relative rounded-3xl border border-slate-700/60 bg-slate-900/70 px-5 py-6 shadow-[0_24px_90px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:px-7 sm:py-7">
                                <div className="mb-5 flex items-start justify-between">
                                    <div>
                                        <h2 className="text-lg sm:text-xl font-semibold">
                                            {isLogin ? 'Sign in with email' : 'Create a new account'}
                                        </h2>
                                        <p className="mt-1 text-xs sm:text-sm text-slate-400">
                                            {isLogin
                                                ? 'Authenticate to access your secure CodeGuardian workspace.'
                                                : 'Set strong credentials to start securing your codebase.'}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-end gap-1">
                                        <span className="rounded-full bg-slate-800/70 px-2.5 py-1 text-[10px] font-medium text-slate-300 border border-slate-600/80">
                                            Encrypted in transit & at rest
                                        </span>
                                    </div>
                                </div>

                                {/* Form */}
                                <form className="space-y-4" onSubmit={handleSubmit}>
                                    {!isLogin && (
                                        <div className="space-y-1.5 text-left">
                                            <label className="text-xs font-medium text-slate-200">
                                                Full name
                                            </label>
                                            <div className="flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-2.5 text-sm focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400/70 transition-all">
                                                <span className="text-slate-500 text-xs">👤</span>
                                                <input
                                                    type="text"
                                                    placeholder="Ada Lovelace"
                                                    className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-1.5 text-left">
                                        <label className="text-xs font-medium text-slate-200">
                                            Work email
                                        </label>
                                        <div className="flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-2.5 text-sm focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400/70 transition-all">
                                            <span className="text-slate-500 text-xs">@</span>
                                            <input
                                                type="email"
                                                placeholder="you@company.dev"
                                                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5 text-left">
                                        <div className="flex items-center justify-between">
                                            <label className="text-xs font-medium text-slate-200">
                                                Password
                                            </label>
                                            {isLogin && (
                                                <button
                                                    type="button"
                                                    className="text-[11px] font-medium text-cyan-300 hover:text-cyan-200"
                                                >
                                                    Forgot password?
                                                </button>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-2.5 text-sm focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400/70 transition-all">
                                            <span className="text-slate-500 text-xs">•••</span>
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder={isLogin ? 'Enter your password' : 'Create a strong password'}
                                                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                                            />
                                            <button
                                                type="button"
                                                className="text-[11px] text-slate-400 hover:text-cyan-300"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? 'Hide' : 'Show'}
                                            </button>
                                        </div>

                                        {!isLogin && (
                                            <div className="mt-2 space-y-1">
                                                <div className="flex items-center justify-between text-[10px] text-slate-400">
                                                    <span>Strength</span>
                                                    <span className="font-medium text-emerald-300">
                                                        Guardian-grade
                                                    </span>
                                                </div>
                                                <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                                                    <div className="w-1/4 bg-amber-400" />
                                                    <div className="w-1/4 bg-yellow-400" />
                                                    <div className="w-1/4 bg-emerald-400" />
                                                    <div className="w-1/4 bg-cyan-400" />
                                                </div>
                                                <ul className="mt-1 grid grid-cols-2 gap-x-3 gap-y-0.5 text-[10px] text-slate-400">
                                                    <li>• 12+ characters</li>
                                                    <li>• Upper & lower case</li>
                                                    <li>• Number</li>
                                                    <li>• Special symbol</li>
                                                </ul>
                                            </div>
                                        )}
                                    </div>

                                    {!isLogin && (
                                        <div className="space-y-1.5 text-left">
                                            <label className="text-xs font-medium text-slate-200">
                                                Team size (optional)
                                            </label>
                                            <select
                                                className="w-full rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/70"
                                            >
                                                <option className="bg-slate-900">Just me</option>
                                                <option className="bg-slate-900">2 - 10 engineers</option>
                                                <option className="bg-slate-900">11 - 50 engineers</option>
                                                <option className="bg-slate-900">51+ engineers</option>
                                            </select>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between text-xs text-slate-400">
                                        <label className="inline-flex items-center gap-2">
                                            <span className="relative inline-flex h-4 w-7 items-center rounded-full bg-slate-800">
                                                <span className="absolute inset-0 rounded-full border border-slate-600/80" />
                                                <span className="ml-0.5 inline-block h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.7)]" />
                                            </span>
                                            <span className="text-[11px]">
                                                Keep this device trusted
                                            </span>
                                        </label>
                                        {!isLogin && (
                                            <span className="text-[11px]">
                                                By continuing, you agree to our{' '}
                                                <button type="button" className="text-cyan-300 hover:text-cyan-200 underline-offset-2 hover:underline">
                                                    Terms
                                                </button>
                                            </span>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-slate-950 shadow-[0_10px_40px_rgba(14,165,233,0.7)] transition-transform hover:-translate-y-0.5 disabled:opacity-80 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span className="inline-flex h-4 w-4 items-center justify-center">
                                                    <span className="h-4 w-4 rounded-full border-2 border-slate-900/60 border-t-slate-950 animate-spin" />
                                                </span>
                                                <span>{isLogin ? 'Signing you in…' : 'Securing workspace…'}</span>
                                            </>
                                        ) : (
                                            <span>{isLogin ? 'Sign in to workspace' : 'Create secure workspace'}</span>
                                        )}
                                    </button>
                                </form>

                                {/* Divider */}
                                <div className="mt-5 flex items-center gap-3 text-[11px] text-slate-500">
                                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-600/70 to-transparent" />
                                    <span>or continue with</span>
                                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-600/70 to-transparent" />
                                </div>

                                {/* Social / SSO */}
                                <div className="mt-3 grid grid-cols-3 gap-2">
                                    {['GitHub', 'Google', 'SAML'].map((provider) => (
                                        <button
                                            key={provider}
                                            type="button"
                                            className="flex items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-[11px] font-medium text-slate-200 hover:border-cyan-400/70 hover:bg-slate-900 transition-colors"
                                        >
                                            {provider}
                                        </button>
                                    ))}
                                </div>

                                {/* Switch auth mode */}
                                <p className="mt-4 text-center text-[11px] text-slate-400">
                                    {isLogin ? (
                                        <>
                                            New to CodeGuardian?{' '}
                                            <button
                                                type="button"
                                                className="text-cyan-300 hover:text-cyan-200 underline-offset-2 hover:underline"
                                                onClick={() => onToggleMode && onToggleMode('signup')}
                                            >
                                                Create an account
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            Already secured your workspace?{' '}
                                            <button
                                                type="button"
                                                className="text-cyan-300 hover:text-cyan-200 underline-offset-2 hover:underline"
                                                onClick={() => onToggleMode && onToggleMode('login')}
                                            >
                                                Sign in instead
                                            </button>
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export const LoginPage = (props) => <AuthLayout mode="login" {...props} />;

export const SignupPage = (props) => <AuthLayout mode="signup" {...props} />;

export default AuthLayout;

