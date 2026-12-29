/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Globe2, Link as LinkIcon, Smartphone, CalendarClock, Layers, Palette } from "lucide-react";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen font-sans">
            {/* Navbar */}
            <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 flex items-center justify-between px-6 py-4 rounded-full m-4 max-w-[calc(100%-2rem)] mx-auto shadow-sm border border-slate-100">
                <div className="flex items-center gap-6">
                    <Link href="/" className="font-bold text-2xl tracking-tighter flex items-center gap-2">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Link-Nexo</span>
                        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-violet-700">Beta</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 hover:text-slate-900">
                        <Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link>
                        <Link href="#themes" className="hover:text-blue-600 transition-colors">Themes</Link>
                        <Link href="#faq" className="hover:text-blue-600 transition-colors">FAQ</Link>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/login" className="hidden md:block py-2.5 px-6 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full text-sm font-semibold transition-colors text-slate-700">
                        Log in
                    </Link>
                    <Link href="/signup" className="py-2.5 px-6 bg-blue-600 text-white hover:bg-blue-700 rounded-full text-sm font-semibold transition-colors shadow-md">
                        Create account
                    </Link>
                    <button className="md:hidden text-slate-800">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-40 pb-20 px-6 md:px-12 bg-slate-950 text-white min-h-[90vh] flex items-center relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-white mt-10">
                            One calm page for <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">all your links.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-300 font-medium">
                            Link-Nexo is a link-in-bio app in beta. Claim a handle, add your links and socials, style the page, and share it anywhere — including with a QR code.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
                            <Link href="/signup" className="py-5 px-8 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-lg whitespace-nowrap transition-colors shadow-lg text-center">
                                Create your account
                            </Link>
                            <Link href="#features" className="py-5 px-8 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold text-lg whitespace-nowrap transition-colors text-center">
                                See what it does
                            </Link>
                        </div>
                        <p className="text-sm text-slate-400">Live at link-nexo-app.vercel.app — your profile lives at your own handle there.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden lg:flex justify-center perspective-[1000px]"
                    >
                        <div className="w-[340px] h-[680px] bg-slate-900 rounded-[3rem] p-3 relative overflow-hidden shadow-2xl border-4 border-slate-800 transform rotate-[-5deg] hover:rotate-0 transition-transform duration-700 ease-out z-20">
                            <div className="w-full h-full bg-slate-50 rounded-[2.5rem] shadow-inner relative overflow-hidden">
                                <div className="absolute top-0 w-full h-7 flex justify-center items-start z-10 pt-2">
                                    <div className="w-32 h-6 bg-slate-900 rounded-full"></div>
                                </div>
                                <div className="p-8 pt-16 flex flex-col gap-4 items-center h-full relative z-10">
                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        className="w-24 h-24 rounded-full mb-4 shadow-lg border-4 border-white overflow-hidden bg-white"
                                    >
                                        <img src="/avatar.png" alt="Avatar" className="w-full h-full object-cover" />
                                    </motion.div>
                                    <div className="w-48 h-6 bg-slate-200 rounded-full mb-8"></div>
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-full h-14 bg-white shadow-sm border border-slate-100 rounded-xl max-w-[85%] mx-auto hover:scale-105 transition-transform flex items-center px-4">
                                            <div className="w-8 h-8 rounded bg-slate-100 flex-shrink-0"></div>
                                            <div className="w-32 h-4 bg-slate-100 rounded ml-4"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Essential Tools Grid */}
            <section id="features" className="py-24 bg-slate-50 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-extrabold mb-16 text-slate-900">All your essential tools,<br />accessible in one simple link.</motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-900 text-white p-8 rounded-[2rem] min-h-[400px] flex flex-col justify-end relative overflow-hidden group shadow-xl">
                            <div className="absolute top-8 left-8 right-8 h-48 bg-slate-800 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent"></div>
                                <Palette className="w-16 h-16 text-blue-400 relative z-10" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 z-10">Themes and appearance you can preview as you edit.</h3>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="bg-slate-900 text-white p-8 rounded-[2rem] min-h-[400px] flex flex-col justify-end relative overflow-hidden group shadow-xl">
                            <div className="absolute top-8 left-8 right-8 h-48 bg-slate-800 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-transparent"></div>
                                <CalendarClock className="w-16 h-16 text-indigo-400 relative z-10" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 z-10">Add, reorder, hide, and schedule links from one dashboard.</h3>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }} className="bg-slate-900 text-white p-8 rounded-[2rem] min-h-[400px] flex flex-col justify-end relative overflow-hidden group shadow-xl">
                            <div className="absolute top-8 left-8 right-8 h-48 bg-slate-800 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 to-transparent"></div>
                                <Layers className="w-16 h-16 text-violet-400 relative z-10" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 z-10">Multiple profiles from one account, plus QR code sharing.</h3>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Setup Alternating Sections Wrapper */}
            <div className="flex flex-col">
                {/* Feature Block - Themes */}
                <section id="themes" className="py-24 bg-indigo-950 text-white px-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none" />

                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                            className="space-y-6 order-2 md:order-1"
                        >
                            <div className="inline-flex items-center rounded-full border border-purple-500/30 px-3 py-1 text-sm font-medium text-purple-300 bg-purple-500/10">Personalization</div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">Themes that feel like you.</h2>
                            <p className="text-xl font-medium text-indigo-200">Choose a theme, accent colour, font style, and link style, and preview the result as you edit.</p>
                            <Link href="/signup" className="inline-flex items-center py-4 px-8 bg-white text-indigo-950 rounded-full font-bold text-lg transition-colors hover:bg-gray-100 group">
                                Create your account <Palette className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                            </Link>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                            className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[2rem] aspect-[3/4] flex flex-col items-center justify-center p-8 w-full max-w-sm mx-auto order-1 md:order-2 relative mt-12 md:mt-0 shadow-2xl"
                        >
                            <div className="w-full h-full bg-white rounded-[2rem] shadow-xl border-8 border-slate-800 relative max-h-[500px] overflow-hidden flex flex-col">
                                <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 flex justify-center items-center z-20">
                                    <div className="w-16 h-1.5 bg-slate-600 rounded-full"></div>
                                </div>
                                <motion.div
                                    initial={{ backgroundColor: "#ffffff" }}
                                    animate={{ backgroundColor: ["#ffffff", "#0f172a", "#170f2a", "#ffffff"] }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="flex-1 w-full pt-10 px-4 flex flex-col gap-4 relative"
                                >
                                    <motion.div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 mx-auto mt-4" />
                                    <motion.div animate={{ backgroundColor: ["#f1f5f9", "#1e293b", "#2d1b4e", "#f1f5f9"] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="w-3/4 h-8 rounded-lg mx-auto" />
                                    <motion.div className="space-y-3 mt-4">
                                        {[1, 2, 3].map(i => (
                                            <motion.div
                                                key={i}
                                                animate={{
                                                    backgroundColor: ["#ffffff", "#cbd5e1", "#8b5cf6", "#ffffff"],
                                                    borderColor: ["#e2e8f0", "#334155", "#4c1d95", "#e2e8f0"]
                                                }}
                                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                                className="w-full h-12 rounded-xl border-2 shadow-sm"
                                            />
                                        ))}
                                    </motion.div>

                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur shadow-2xl rounded-2xl p-4 border flex gap-2 z-30">
                                        <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-200"></div>
                                        <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-700"></div>
                                        <div className="w-8 h-8 rounded-full bg-purple-900 border-2 border-purple-700"></div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </section>

            </div>

            {/* Users Grid Section */}
            <section className="py-24 bg-white px-6">
                <div className="max-w-6xl mx-auto text-center space-y-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
                        One page, whatever you are sharing.
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                        {[
                            { name: "Creators", title: "Links and socials together", bio: "Put your latest work, channels, and profiles behind one address.", color: "from-blue-400 to-indigo-500" },
                            { name: "Developers", title: "Projects in one place", bio: "Share your portfolio, repositories, and writing from a single handle.", color: "from-violet-400 to-purple-500" },
                            { name: "Freelancers", title: "Easy to hand over", bio: "Share a QR code in person, or drop your profile link in any bio.", color: "from-emerald-400 to-teal-500" },
                            { name: "Students", title: "Simple to keep current", bio: "Add, reorder, hide, or schedule links as your projects change.", color: "from-orange-400 to-red-500" },
                            { name: "Teams", title: "More than one profile", bio: "Run multiple profiles from one account and switch between them.", color: "from-purple-400 to-violet-500" },
                            { name: "Everyone else", title: "Calm and tidy", bio: "One page for the links you actually want people to find.", color: "from-slate-600 to-slate-800" }
                        ].map((user, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                key={i}
                                className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 hover:shadow-xl transition-all flex flex-col items-center text-center group"
                            >
                                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${user.color} mb-4 flex items-center justify-center border-4 border-white shadow-md group-hover:scale-110 transition-transform`}>
                                    <span className="text-2xl font-bold text-white">{user.name[0]}</span>
                                </div>
                                <h3 className="font-bold text-xl text-slate-900">{user.name}</h3>
                                <p className="text-blue-600 font-medium mb-4">{user.title}</p>
                                <p className="text-sm text-slate-600 border-t border-slate-200 pt-4 w-full">{user.bio}</p>
                            </motion.div>
                        ))}
                    </div>
                    <Link href="/signup" className="inline-flex py-4 px-10 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
                        Claim your handle
                    </Link>
                </div>
            </section>

            {/* 3 Easy Steps */}
            <section className="py-32 bg-slate-50 px-6 border-y border-slate-200">
                <div className="max-w-5xl mx-auto text-center space-y-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">Get started in 3 steps.</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white border rounded-[2rem] p-8 relative pt-16 shadow-sm hover:shadow-md transition-shadow">
                            <div className="absolute top-8 left-8 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl">1</div>
                            <h3 className="text-xl font-bold mb-4 text-slate-900">Claim</h3>
                            <p className="text-slate-600 font-medium leading-relaxed mb-8 h-16">
                                Create an account and claim the handle you want.
                            </p>
                            <div className="w-full h-32 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                                <div className="bg-white rounded-lg shadow-sm p-3 px-5 border text-sm font-bold text-slate-600 flex items-center gap-2 z-10">
                                    <Globe2 className="w-4 h-4 text-slate-400" /> link-nexo-app.vercel.app/you
                                </div>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white border rounded-[2rem] p-8 relative pt-16 shadow-sm hover:shadow-md transition-shadow">
                            <div className="absolute top-8 left-8 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl">2</div>
                            <h3 className="text-xl font-bold mb-4 text-slate-900">Customize</h3>
                            <p className="text-slate-600 font-medium leading-relaxed mb-8 h-16">
                                Add links and socials, reorder them, and pick a theme.
                            </p>
                            <div className="w-full h-32 bg-slate-50 rounded-xl border border-slate-200 flex gap-3 items-end justify-center pb-4 px-4 overflow-hidden relative">
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                                <motion.div initial={{ height: 0 }} whileInView={{ height: "66%" }} viewport={{ once: true }} className="w-1/3 bg-slate-800 rounded-t-xl z-10 shadow-lg"></motion.div>
                                <motion.div initial={{ height: 0 }} whileInView={{ height: "100%" }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="w-1/3 bg-blue-600 rounded-t-xl z-10 shadow-lg"></motion.div>
                                <motion.div initial={{ height: 0 }} whileInView={{ height: "80%" }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="w-1/3 bg-indigo-500 rounded-t-xl z-10 shadow-lg"></motion.div>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="bg-white border rounded-[2rem] p-8 relative pt-16 shadow-sm hover:shadow-md transition-shadow">
                            <div className="absolute top-8 left-8 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl">3</div>
                            <h3 className="text-xl font-bold mb-4 text-slate-900">Share</h3>
                            <p className="text-slate-600 font-medium leading-relaxed mb-8 h-16">
                                Share your profile address anywhere, or hand over its QR code.
                            </p>
                            <div className="w-full h-32 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center gap-4 overflow-hidden relative">
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 z-10 border border-blue-200 shadow-sm"><Globe2 /></motion.div>
                                <motion.div animate={{ rotate: -360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 z-10 border border-indigo-200 shadow-sm"><LinkIcon /></motion.div>
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 z-10 border border-violet-200 shadow-sm"><Smartphone /></motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Beta CTA */}
            <section className="py-24 bg-blue-600 text-white px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Try the beta today.</h2>
                <Link href="/signup" className="inline-flex py-4 px-10 bg-white text-blue-600 hover:bg-slate-50 rounded-full font-bold text-xl transition-colors shadow-xl">
                    Create your account
                </Link>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-32 bg-white px-6">
                <div className="max-w-3xl mx-auto space-y-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center mb-16 text-slate-900">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {[
                            { q: "What is Link-Nexo?", a: "Link-Nexo is a link-in-bio app in beta. You claim a handle, add your links and socials, choose how the page looks, and share one address everywhere." },
                            { q: "What can I do with it today?", a: "Create one or more profiles, add and reorder links, schedule links, add socials, customise themes and appearance, share with a QR code, and adjust accessibility settings." },
                            { q: "What is not built yet?", a: "Roadmap — not built yet: analytics, newsletter and lead capture, email sequences, custom domains, and embeds and integrations. They are planned directions, not part of the beta today." },
                            { q: "Who makes Link-Nexo?", a: "Link-Nexo is built by StarterDev. It is a beta product, so expect it to keep changing as it is refined." }
                        ].map((faq, i) => (
                            <details key={i} className="group border border-slate-200 rounded-2xl p-6 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                                <summary className="flex justify-between items-center font-bold text-xl text-slate-800 list-none">
                                    {faq.q}
                                    <span className="transition-transform group-open:rotate-180 text-blue-600">
                                        <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <p className="text-slate-600 mt-4 leading-relaxed font-medium">
                                    {faq.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-32 bg-slate-950 text-white px-6 text-center relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-blue-500/20 blur-[100px] pointer-events-none"></div>

                <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
                    <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] max-w-3xl">
                        Claim your handle today
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 mt-8">
                        <Link href="/signup" className="py-4 px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-xl transition-colors shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                            Create your account
                        </Link>
                        <a href="https://github.com/femisowems/link-nexo-app" target="_blank" rel="noreferrer" className="py-4 px-10 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold text-xl transition-colors backdrop-blur-sm">
                            View GitHub
                        </a>
                    </div>
                </div>
            </section>

            {/* Actual Footer */}
            <footer className="bg-white py-16 px-6 border-t border-slate-200">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 text-sm">
                    <div className="col-span-2 lg:col-span-2 space-y-6">
                        <Link href="/" className="font-bold text-2xl tracking-tighter flex items-center gap-2 mb-4">
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Link-Nexo</span>
                        </Link>
                        <p className="text-slate-500 max-w-xs text-base">A link-in-bio app in beta, built by StarterDev. One calm page for all your links.</p>
                        <div className="flex gap-4 pt-4">
                            <Link href="/login" className="py-2.5 px-6 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-full font-bold transition-colors">Log in</Link>
                            <Link href="/signup" className="py-2.5 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-colors">Create account</Link>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-bold text-lg text-slate-900">Product</h4>
                        <ul className="space-y-3 text-slate-600 font-medium">
                            <li><Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link></li>
                            <li><Link href="#themes" className="hover:text-blue-600 transition-colors">Themes</Link></li>
                            <li><Link href="#faq" className="hover:text-blue-600 transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-bold text-lg text-slate-900">Resources</h4>
                        <ul className="space-y-3 text-slate-600 font-medium">
                            <li><a href="https://github.com/femisowems/link-nexo-app" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">GitHub repository</a></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-bold text-lg text-slate-900">Account</h4>
                        <ul className="space-y-3 text-slate-600 font-medium">
                            <li><Link href="/login" className="hover:text-blue-600 transition-colors">Log in</Link></li>
                            <li><Link href="/signup" className="hover:text-blue-600 transition-colors">Create account</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 font-medium">
                    <p>&copy; {new Date().getFullYear()} StarterDev. Link-Nexo (Beta) — MIT License.</p>
                    <div className="flex items-center gap-2">
                        <span>Built with</span>
                        <span className="text-red-500">❤️</span>
                        <span>by StarterDev</span>
                    </div>
                </div>
            </footer>
        </div >
    );
}
