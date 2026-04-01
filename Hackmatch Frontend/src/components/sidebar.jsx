import { Link, useLocation, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { motion } from "framer-motion"
import {
  Zap,
  LayoutDashboard,
  Heart,
  Users,
  MessageSquare,
  Trophy,
  User,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/Context/Context"

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/swipe", icon: Heart, label: "Find Match" },
  { href: "/team-builder", icon: Users, label: "Team Builder" },
  { href: "/chat", icon: MessageSquare, label: "Chat", hasNotification: true },
  { href: "/hackathons", icon: Trophy, label: "Hackathons" },
  { href: "/profile", icon: User, label: "Profile" },
]

export function Sidebar({setIsAuth}) {
  const location = useLocation()
  const navigate = useNavigate()

  const {logout} = useAuth();

  // ✅ Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  // ✅ Logout functionality
  const handleLogout = () => {
    logout();
    navigate("/login")
  }

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-[72px] lg:w-[240px] glass border-r border-border/50 flex flex-col">
      
      {/* Animated glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-32 h-32 rounded-full opacity-20"
          style={{
            background: "var(--gradient-cool)",
            filter: "blur(40px)",
            top: "20%",
            left: "-20%",
          }}
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-24 h-24 rounded-full opacity-15"
          style={{
            background: "var(--gradient-warm)",
            filter: "blur(30px)",
            bottom: "30%",
            right: "-10%",
          }}
          animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Logo */}
      <Link
        to="/dashboard"
        className="relative flex items-center gap-3 px-4 py-6 border-b border-border/50"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-xl gradient-btn">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <span className="hidden lg:block font-display font-bold text-lg gradient-text">
          HackMatch
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                isActive ? "bg-primary/10" : "hover:bg-muted/50"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full"
                  style={{ background: "var(--gradient-primary)" }}
                />
              )}

              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-lg transition-all",
                  isActive
                    ? "text-cyan"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              >
                <Icon className="w-5 h-5" />

                {item.hasNotification && (
                  <motion.span
                    className="absolute top-2 left-7 lg:left-8 w-2 h-2 rounded-full bg-rose"
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>

              <span
                className={cn(
                  "hidden lg:block text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              >
                {item.label}
              </span>

              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
                  style={{
                    background: "var(--gradient-primary)",
                    filter: "blur(10px)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-border/50">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-3 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="hidden lg:block text-sm font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  )
}