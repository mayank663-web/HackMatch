import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Users, Code, Palette, Brain, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { HexGridBg } from "@/components/backgrounds"
import { cn } from "@/lib/utils"

const teamStrengths = [
  { name: "Technical", value: 92, color: "cyan" },
  { name: "Design", value: 88, color: "rose" },
  { name: "Communication", value: 85, color: "amber" },
  { name: "Innovation", value: 90, color: "violet" },
]

const suggestedTeam = [
  {
    name: "Sarah Chen",
    role: "UI/UX Designer",
    skills: ["Figma", "React", "Tailwind CSS"],
    matchScore: 94,
    initials: "SC",
    gradient: "from-rose to-violet",
    reason: "Strong design skills to create engaging user interfaces for your AI app",
  },
  {
    name: "Alex Kim",
    role: "Backend Dev",
    skills: ["Python", "FastAPI", "PostgreSQL"],
    matchScore: 91,
    initials: "AK",
    gradient: "from-cyan to-blue-500",
    reason: "Expert in building scalable APIs to power your AI features",
  },
  {
    name: "Jordan Lee",
    role: "ML Engineer",
    skills: ["PyTorch", "LangChain", "OpenAI"],
    matchScore: 96,
    initials: "JL",
    gradient: "from-emerald to-teal-400",
    reason: "Deep ML expertise to implement your core AI functionality",
  },
  {
    name: "Taylor Swift",
    role: "DevOps",
    skills: ["AWS", "Docker", "Kubernetes"],
    matchScore: 87,
    initials: "TS",
    gradient: "from-amber to-orange-400",
    reason: "Will ensure smooth deployment and scaling of your application",
  },
]

const roleIcons = {
  "UI/UX Designer": Palette,
  "Backend Dev": Code,
  "ML Engineer": Brain,
  "DevOps": Zap,
}

export default function TeamBuilderPage() {
  const [projectIdea, setProjectIdea] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [showTeam, setShowTeam] = useState(false)
  const [hoveredMember, setHoveredMember] = useState(null)

  const handleGenerate = async () => {
    if (!projectIdea.trim()){
      alert("please enter a project idea")
      return
    }
    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsGenerating(false)
    setShowTeam(true)
  }

  const handleChange = (e) => {
  setProjectIdea(e.target.value)
  setShowTeam(false)   
}

  return (
      <div className="relative min-h-screen p-6 lg:p-8">
        <HexGridBg />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display font-bold text-2xl md:text-3xl mb-2">
              AI Team Builder
            </h1>
            <p className="text-muted-foreground">
              Describe your project and we&apos;ll assemble the perfect team
            </p>
          </motion.div>

          {/* Input Section */}
          <motion.div
            className="glass rounded-2xl p-6 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-sm font-medium mb-2">
              Describe your project idea
            </label>
            <Textarea
              placeholder="E.g., An AI-powered app that helps students learn programming through interactive challenges and personalized feedback..."
              value={projectIdea}
              onChange={handleChange}
              className="bg-muted/50 border-border/50 min-h-30 resize-none mb-4"
            />
            <Button
              onClick={handleGenerate}
              disabled={!projectIdea.trim() || isGenerating}
              className="w-full gradient-btn border-0 text-white"
            >
              {isGenerating ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Dream Team
                </>
              )}
            </Button>
          </motion.div>

          {/* Generated Team Display */}
          <AnimatePresence>
            {showTeam && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Circular Team Layout */}
                <div className="relative h-100 md:h-125 mb-12">
                  {/* Center - Project Summary */}
                  <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-48 md:h-48 glass rounded-full flex items-center justify-center text-center p-4 z-10"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                  >
                    <div>
                      <Users className="w-8 h-8 mx-auto mb-2 text-cyan" />
                      <p className="text-sm font-medium gradient-text">Your Dream Team</p>
                      <p className="text-xs text-muted-foreground mt-1">4 members</p>
                    </div>
                  </motion.div>

                  {/* Team Members around the circle */}
                  {suggestedTeam.map((member, index) => {
                    const angle = (index * 90 - 45) * (Math.PI / 180)
                    const radius = 150
                    const x = Math.cos(angle) * radius
                    const y = Math.sin(angle) * radius
                    const Icon = roleIcons[member.role] || Code

                    return (
                      <motion.div
                        key={member.name}
                        className="absolute left-1/2 top-1/2"
                        style={{ x: x - 40, y: y - 40 }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                        onMouseEnter={() => setHoveredMember(index)}
                        onMouseLeave={() => setHoveredMember(null)}
                      >
                        {/* Connection line */}
                        <svg
                          className="absolute pointer-events-none"
                          style={{
                            left: 40,
                            top: 40,
                            width: Math.abs(x),
                            height: Math.abs(y),
                            transform: `translate(${-x > 0 ? -Math.abs(x) : 0}px, ${-y > 0 ? -Math.abs(y) : 0}px)`,
                          }}
                        >
                          <line
                            x1={-x > 0 ? Math.abs(x) : 0}
                            y1={-y > 0 ? Math.abs(y) : 0}
                            x2={-x > 0 ? 0 : Math.abs(x)}
                            y2={-y > 0 ? 0 : Math.abs(y)}
                            stroke="hsl(var(--cyan))"
                            strokeWidth="1"
                            strokeOpacity="0.2"
                          />
                        </svg>

                        {/* Member avatar */}
                        <motion.div
                          className={cn(
                            "w-20 h-20 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all",
                            `bg-linear-to-br ${member.gradient}`
                          )}
                          whileHover={{ scale: 1.15 }}
                        >
                          <Icon className="w-6 h-6 text-white mb-1" />
                          <span className="text-white text-xs font-bold">{member.initials}</span>
                        </motion.div>

                        {/* Hover info */}
                        <AnimatePresence>
                          {hoveredMember === index && (
                            <motion.div
                              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 glass rounded-xl p-4 w-64 z-20"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                            >
                              <div className="font-medium">{member.name}</div>
                              <div className="text-sm text-cyan">{member.role}</div>
                              <div className="flex flex-wrap gap-1 my-2">
                                {member.skills.map((skill) => (
                                  <span key={skill} className="px-2 py-0.5 rounded-full text-xs bg-muted">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                              <p className="text-xs text-muted-foreground">{member.reason}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Team Strength Analysis */}
                <motion.div
                  className="glass rounded-2xl p-6 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <h3 className="font-display font-semibold text-lg mb-4">Team Strength Analysis</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {teamStrengths.map((strength, index) => (
                      <div key={strength.name}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-muted-foreground">{strength.name}</span>
                          <span className="text-sm font-medium">{strength.value}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className={cn(
                              "h-full rounded-full",
                              strength.color === "cyan" && "bg-cyan",
                              strength.color === "rose" && "bg-rose",
                              strength.color === "amber" && "bg-amber",
                              strength.color === "violet" && "bg-violet"
                            )}
                            initial={{ width: 0 }}
                            animate={{ width: `${strength.value}%` }}
                            transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Team Member Cards */}
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  {suggestedTeam.map((member, index) => {
                    const Icon = roleIcons[member.role] || Code
                    return (
                      <motion.div
                        key={member.name}
                        className="glass rounded-xl p-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1 + index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -4 }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${member.gradient} flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="font-medium">{member.name}</div>
                            <div className="text-sm text-muted-foreground">{member.role}</div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {member.skills.map((skill) => (
                            <span key={skill} className="px-2 py-0.5 rounded-full text-xs bg-muted">
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-emerald">{member.matchScore}% match</span>
                          <Button size="sm" className="gradient-btn border-0 text-white text-xs h-7">
                            Invite
                          </Button>
                        </div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
  )
}