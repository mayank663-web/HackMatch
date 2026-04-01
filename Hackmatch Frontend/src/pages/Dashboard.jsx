import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom";
import {
  Bell,
  Heart,
  Users,
  Trophy,
  Sparkles,
  Calendar,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConstellationBg } from "@/components/backgrounds"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Matches", value: 24, color: "cyan", icon: Heart },
  { label: "Teams", value: 8, color: "emerald", icon: Users },
  { label: "Hackathons", value: 12, color: "amber", icon: Trophy },
]

const quickActions = [
  { label: "Find Match", href: "/swipe", icon: Heart, gradient: "from-rose to-pink-400" },
  { label: "Browse Hackathons", href: "/hackathons", icon: Trophy, gradient: "from-amber to-orange-400" },
  { label: "Build Team", href: "/team-builder", icon: Users, gradient: "from-emerald to-teal-400" },
]

const upcomingHackathons = [
  { name: "AI Builders Hack", date: "Apr 15-17", domain: "AI/ML", color: "violet" },
  { name: "Web3 Summit", date: "Apr 22-24", domain: "Web3", color: "cyan" },
  { name: "HealthTech Challenge", date: "May 1-3", domain: "Health", color: "emerald" },
]

const recentMatches = [
  { name: "Sarah Chen", role: "UI Designer", match: 92, initials: "SC", gradient: "from-rose to-violet" },
  { name: "Alex Kim", role: "Backend Dev", match: 88, initials: "AK", gradient: "from-cyan to-blue-500" },
  { name: "Jordan Lee", role: "ML Engineer", match: 85, initials: "JL", gradient: "from-emerald to-teal-400" },
]

const notifications = [
  { id: 1, text: "Sarah Chen accepted your team invite!", time: "2m ago" },
  { id: 2, text: "New hackathon: AI Builders Hack is now open!", time: "1h ago" },
  { id: 3, text: "You have 3 new match suggestions", time: "3h ago" },
]

function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1000
    const steps = 30
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return <span>{count}</span>
}

export default function DashboardPage() {

  const [showNotifications, setShowNotifications] = useState(false)

  return (
      <div className="relative min-h-screen p-6 lg:p-8">
        <ConstellationBg />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h1 className="font-display font-bold text-2xl md:text-3xl mb-1">
                Welcome back, Hacker! <span className="wave-hand">👋</span>
              </h1>
              <p className="text-muted-foreground">Ready to find your next teammate?</p>
            </div>

            {/* Notifications */}
            <div className="relative">
              <Button
                variant="outline"
                size="icon"
                className="relative border-border/50 hover:bg-muted/50"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose text-[10px] text-white flex items-center justify-center">
                  3
                </span>
              </Button>

              {showNotifications && (
                <motion.div
                  className="absolute right-0 top-12 w-80 glass rounded-xl p-4 z-50"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  <h3 className="font-medium mb-3">Notifications</h3>
                  <div className="space-y-3">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="flex items-start gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-cyan mt-1.5 shrink-0" />
                        <div className="flex-1">
                          <p className="text-foreground">{notif.text}</p>
                          <p className="text-xs text-muted-foreground">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            className="relative glass rounded-2xl p-8 mb-8 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="absolute inset-0 shimmer pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display font-bold text-2xl mb-2">
                  Find Your Next <span className="gradient-text">Teammate</span>
                </h2>
                <p className="text-muted-foreground">
                  Our AI has found 12 new potential matches for you today.
                </p>
              </div>
              <Button asChild size="lg" className="gradient-btn border-0 text-white shrink-0">
                <Link to="/swipe">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Matching
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 md:gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  className={cn(
                    "glass rounded-xl p-4 md:p-6 border-l-2",
                    stat.color === "cyan" && "border-l-cyan",
                    stat.color === "emerald" && "border-l-emerald",
                    stat.color === "amber" && "border-l-amber"
                  )}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn(
                      "w-5 h-5",
                      stat.color === "cyan" && "text-cyan",
                      stat.color === "emerald" && "text-emerald",
                      stat.color === "amber" && "text-amber"
                    )} />
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                  </div>
                  <div className="font-display font-bold text-3xl mt-2">
                    <AnimatedCounter value={stat.value} />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Quick Actions */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Link key={action.label} to={action.href}>
                  <motion.div
                    className="glass rounded-xl p-6 hover:bg-muted/30 transition-all group cursor-pointer"
                    whileHover={{ scale: 1.02, y: -4 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${action.gradient} flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{action.label}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </motion.div>

          {/* Two columns */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Upcoming Hackathons */}
            <motion.div
              className="glass rounded-xl p-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-lg">Upcoming Hackathons</h3>
                <Link to="/hackathons" className="text-sm text-cyan hover:text-cyan/80">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingHackathons.map((hackathon, index) => (
                  <motion.div
                    key={hackathon.name}
                    className={cn(
                      "flex items-center gap-4 p-3 rounded-lg bg-muted/30 border-l-2",
                      hackathon.color === "violet" && "border-l-violet",
                      hackathon.color === "cyan" && "border-l-cyan",
                      hackathon.color === "emerald" && "border-l-emerald"
                    )}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    <div className="flex-1">
                      <div className="font-medium">{hackathon.name}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {hackathon.date}
                      </div>
                    </div>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs",
                      hackathon.color === "violet" && "bg-violet/20 text-violet",
                      hackathon.color === "cyan" && "bg-cyan/20 text-cyan",
                      hackathon.color === "emerald" && "bg-emerald/20 text-emerald"
                    )}>
                      {hackathon.domain}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recent Matches */}
            <motion.div
              className="glass rounded-xl p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-lg">Recent Matches</h3>
                <Link to="/swipe" className="text-sm text-cyan hover:text-cyan/80">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {recentMatches.map((match, index) => (
                  <motion.div
                    key={match.name}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/30"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    <div className={`w-10 h-10 rounded-full bg-linear-to-br ${match.gradient} flex items-center justify-center text-white text-sm font-bold`}>
                      {match.initials}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{match.name}</div>
                      <div className="text-sm text-muted-foreground">{match.role}</div>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-emerald/20 text-emerald font-medium">
                      {match.match}%
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
  )
}