"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Hexagon, Mail, Lock, Loader2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useAuthStore } from "@/store/authStore"
import { motion, AnimatePresence } from "framer-motion"
import Script from "next/script"

declare global {
  interface Window {
    VANTA: any;
    p5: any;
  }
}

const HERO_CONTENT = [
  {
    headline: "Chat With Your Data",
    description: "Ask questions in plain English. Instantly get SQL, charts, and insights from your databases."
  },
  {
    headline: "Data Intelligence, Simplified",
    description: "Turn complex databases into clear answers with AI-generated queries, visualizations, and insights."
  },
  {
    headline: "Ask. Query. Understand.",
    description: "Transform raw tables into actionable insights through conversational AI and transparent SQL generation."
  },
  {
    headline: "Your AI Data Analyst",
    description: "Connect your databases and ask questions. MARLY generates queries, visualizes results, and explains the data."
  },
  {
    headline: "From Tables to Insights",
    description: "Bridge the gap between business users and databases with AI-powered conversational analytics."
  }
];

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [vantaLoaded, setVantaLoaded] = useState(false)
    const [p5Loaded, setP5Loaded] = useState(false)
    const vantaRef = useRef<HTMLDivElement>(null)
    const vantaEffectRef = useRef<any>(null)
    
    const [currentHeroIndex, setCurrentHeroIndex] = useState(0)
    
    const { login, isLoading } = useAuthStore()
    const router = useRouter()

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentHeroIndex((prev) => (prev + 1) % HERO_CONTENT.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    useEffect(() => {
        const initVanta = () => {
            if (vantaLoaded && p5Loaded && vantaRef.current && !vantaEffectRef.current) {
                try {
                    vantaEffectRef.current = window.VANTA.TOPOLOGY({
                        el: vantaRef.current,
                        p5: window.p5,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        color: 0x00ff88,
                        backgroundColor: 0x0a0a0a
                    })
                } catch (err) {
                    console.error("Vanta initialization failed:", err)
                }
            }
        }

        initVanta();

        return () => {
            if (vantaEffectRef.current) {
                vantaEffectRef.current.destroy()
                vantaEffectRef.current = null
            }
        }
    }, [vantaLoaded, p5Loaded])

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        
        const result = await login(email, password)
        if (result.success) {
            router.push("/dashboard")
        } else {
            setError(result.error || "Invalid credentials")
        }
    }

    return (
        <div className="relative flex min-h-screen bg-[#0a0a0a] overflow-hidden">
            {/* Fallback CSS Background */}
            <div className="absolute inset-0 bg-[#0a0a0a]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_#00ff880a_0%,_transparent_100%)] pointer-events-none" />
            
            <Script 
                src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/p5.min.js" 
                strategy="lazyOnload"
                onLoad={() => setP5Loaded(true)}
            />
            <Script 
                src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.topology.min.js" 
                strategy="lazyOnload"
                onLoad={() => setVantaLoaded(true)}
            />

            {/* Vanta Background Container */}
            <div 
                ref={vantaRef} 
                className="absolute inset-0 z-0 w-full h-full opacity-40" 
            />

            {/* Main Content Layout */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 w-full max-w-[1400px] mx-auto px-6 md:px-12">
                {/* Left Side: Branding */}
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex flex-col justify-center lg:items-start py-12 lg:py-0"
                >
                    <div className="flex items-center gap-4 mb-12">
                        <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/30 shadow-[0_0_30px_rgba(0,255,136,0.2)] transform rotate-12">
                            <Hexagon className="h-10 w-10 md:h-12 md:w-12 text-primary fill-primary/10" />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white font-outfit">
                                MAR<span className="text-primary">LY</span>
                            </h1>
                            <div className="h-1 w-24 bg-primary rounded-full mt-1 shadow-[0_0_10px_rgba(0,255,136,0.5)]" />
                        </div>
                    </div>

                    <div className="relative h-[200px] w-full max-w-lg">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentHeroIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="space-y-4"
                            >
                                <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                                    {HERO_CONTENT[currentHeroIndex].headline}
                                </h2>
                                <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                                    {HERO_CONTENT[currentHeroIndex].description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                        
                        <div className="flex gap-2 mt-8">
                            {HERO_CONTENT.map((_, i) => (
                                <div 
                                    key={i}
                                    className={`h-1 rounded-full transition-all duration-500 ${
                                        i === currentHeroIndex ? "w-8 bg-primary" : "w-2 bg-primary/20"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Login Form */}
                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex flex-col justify-center items-center lg:items-end py-12 lg:py-0"
                >
                    <div className="w-full max-w-md">
                        <Card className="border-border/40 bg-background/40 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
                            <CardHeader className="space-y-1 text-center">
                                <CardTitle className="text-2xl font-bold">Welcome</CardTitle>
                                <CardDescription className="text-muted-foreground/80">
                                    Access your global intelligence hub
                                </CardDescription>
                            </CardHeader>
                            <form onSubmit={handleLogin}>
                                <CardContent className="space-y-4">
                                    {error && (
                                        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium animate-in fade-in slide-in-from-top-1">
                                            {error}
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="admin@gmail.com"
                                                className="pl-10 bg-background/50 border-border/40 focus:border-primary/50 transition-colors"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password">Password</Label>
                                            <button type="button" className="text-xs text-primary hover:underline font-medium">
                                                Forgot password?
                                            </button>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type="password"
                                                className="pl-10 bg-background/50 border-border/40 focus:border-primary/50 transition-colors"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex flex-col gap-4 pt-2">
                                    <Button 
                                        type="submit" 
                                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]" 
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Authenticating...
                                            </>
                                        ) : (
                                            <>
                                                Sign in
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </>
                                        )}
                                    </Button>
                                    
                                    <div className="relative w-full py-2">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-border/40" />
                                        </div>
                                        <div className="relative flex justify-center text-xs uppercase">
                                            <span className="bg-transparent px-2 text-muted-foreground font-semibold">Or</span>
                                        </div>
                                    </div>

                                    <Button 
                                        type="button"
                                        variant="outline" 
                                        className="w-full border-border/40 bg-background/50 hover:bg-background/80 hover:border-primary/40 h-11 transition-all"
                                        onClick={() => {
                                            setEmail("admin@gmail.com")
                                            setPassword("Admin@2026")
                                        }}
                                    >
                                        Use Demo Credentials
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>

                        <p className="text-center lg:text-right text-sm text-muted-foreground mt-8 bg-background/40 backdrop-blur-sm rounded-full py-2 px-6 border border-border/20 inline-block w-full">
                            Don&apos;t have an account?{" "}
                            <button className="text-primary font-bold hover:underline">
                                Contact Marly Support
                            </button>
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-6 left-0 right-0 px-12 flex flex-col md:flex-row justify-between items-center z-10 w-full text-[10px] md:text-xs text-muted-foreground/30 uppercase tracking-widest font-medium">
                <div className="mb-4 md:mb-0">© 2026 MARLY INTELLIGENCE</div>
                <div className="flex gap-6">
                    <button className="hover:text-white transition-colors">Privacy Policy</button>
                    <span className="opacity-20">•</span>
                    <button className="hover:text-white transition-colors">Terms of Service</button>
                    <span className="opacity-20">•</span>
                    <button className="hover:text-white transition-colors">System Status</button>
                </div>
            </div>
        </div>
    )
}
