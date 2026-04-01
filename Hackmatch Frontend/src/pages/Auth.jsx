import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {Link} from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { Zap, Mail, Lock, User, Code, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AuroraWaves, NetworkGraph } from "@/components/backgrounds"
import { formatDate } from "date-fns"
import { useAuth } from "@/Context/Context"

export default function AuthPage({setIsAuth}) {
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const {login} = useAuth();

  const [formData , setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })

  const [error,setError] = useState("")

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if(!formData.email || !formData.password){
      setError("All fields are required")
      return
    }

    if(!isLogin && !formData.name){
      setError("Name is req")
      return
    }

    setIsLoading(true)

    await new Promise((r) => setTimeout(r,1000))

    setIsLoading(false)

    if(isLogin){
      login(formData)
      navigate("/dashboard")
    }else{
      localStorage.removeItem("onboardingDone")
      login(formData)
      navigate("/onboarding")
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Hero */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-card/30">
        <AuroraWaves />
        
        {/* Pulsing rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-primary/20"
              style={{
                width: 200 + i * 100,
                height: 200 + i * 100,
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.1, 0.2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-12 h-12 rounded-xl gradient-btn flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-3xl gradient-text">HackMatch</span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="text-xl text-muted-foreground text-center mb-12 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Connect with brilliant minds. Build amazing things together.
          </motion.p>

          {/* Network Graph */}
          <motion.div
            className="w-full max-w-sm mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <NetworkGraph className="w-full h-auto" />
          </motion.div>

          {/* Floating stat cards */}
          <div className="flex gap-6">
            <motion.div
              className="glass px-6 py-4 rounded-xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="font-display font-bold text-2xl gradient-text-cool">10K+</div>
              <div className="text-sm text-muted-foreground">Active Hackers</div>
            </motion.div>
            <motion.div
              className="glass px-6 py-4 rounded-xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="font-display font-bold text-2xl gradient-text-cool">500+</div>
              <div className="text-sm text-muted-foreground">Teams Formed</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl gradient-text">HackMatch</span>
          </div>

          <div className="glass p-8 rounded-2xl">
            {/* Toggle */}
            <div className="flex mb-8">
              <button
              type="button"
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 text-center font-medium transition-all rounded-l-xl ${
                  isLogin
                    ? "bg-primary/20 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Login
              </button>
              <button
              type="button"
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 text-center font-medium transition-all rounded-r-xl ${
                  !isLogin
                    ? "bg-primary/20 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* ERROR */}
            {
              error && (
                <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
              )
            }

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Button variant="outline" className="border-border/50 hover:bg-muted/50">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </Button>
              <Button variant="outline" className="border-border/50 hover:bg-muted/50">
                <Code className="w-5 h-5 mr-2" />
                GitHub
              </Button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or continue with email</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Full Name"
                        value = {formData.name}
                        name="name"
                        className="pl-10 bg-muted/50 border-border/50 h-12"
                        onChange={handleChange}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="pl-10 bg-muted/50 border-border/50 h-12"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="pl-10 bg-muted/50 border-border/50 h-12"
                />
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <a
                    href="#"
                    className="text-sm text-cyan hover:text-cyan/80 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-12 gradient-btn border-0 text-white font-medium"
                disabled={isLoading}
              >
                {isLoading ? (
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    {isLogin ? "Sign In" : "Create Account"}
                  </>
                )}
              </Button>
            </form>

            {/* Toggle text */}
            <p className="text-center text-sm text-muted-foreground mt-6">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
              type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-cyan hover:text-cyan/80 transition-colors font-medium"
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}