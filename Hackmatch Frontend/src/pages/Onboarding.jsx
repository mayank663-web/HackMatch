import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom";
import {
  Code,
  Server,
  Palette,
  Brain,
  Smartphone,
  Cloud,
  ArrowLeft,
  ArrowRight,
  Globe,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MorphingBlob } from "@/components/backgrounds"
import { cn } from "@/lib/utils"

const roles = [
  { id: "frontend", label: "Frontend Dev", icon: Code, color: "cyan" },
  { id: "backend", label: "Backend Dev", icon: Server, color: "violet" },
  { id: "designer", label: "Designer", icon: Palette, color: "rose" },
  { id: "ml", label: "ML Engineer", icon: Brain, color: "emerald" },
  { id: "mobile", label: "Mobile Dev", icon: Smartphone, color: "amber" },
  { id: "devops", label: "DevOps", icon: Cloud, color: "cyan" },
]

const skills = [
  "React", "Vue", "Angular", "Next.js", "TypeScript", "JavaScript",
  "Python", "Node.js", "Go", "Rust", "Java", "C++",
  "Figma", "Sketch", "Adobe XD", "Tailwind CSS", "SASS", "CSS",
  "TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "LangChain",
  "AWS", "GCP", "Azure", "Docker", "Kubernetes", "PostgreSQL", "MongoDB",
  "React Native", "Flutter", "Swift", "Kotlin",
]

const experienceLevels = [
  { id: "beginner", label: "Beginner", emoji: "🌱", description: "Just starting out, eager to learn" },
  { id: "intermediate", label: "Intermediate", emoji: "🚀", description: "Some projects under my belt" },
  { id: "advanced", label: "Advanced", emoji: "⚡", description: "Comfortable with complex projects" },
  { id: "expert", label: "Expert", emoji: "🏆", description: "Years of experience, mentor others" },
]

const steps = ["Role", "Skills", "Experience", "Profile"]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedRole, setSelectedRole] = useState(null)
  const [selectedSkills, setSelectedSkills] = useState([])
  const [selectedExperience, setSelectedExperience] = useState(null)
  const [bio, setBio] = useState("")
  const [githubUrl, setGithubUrl] = useState("")
  const router = useNavigate()

  const progress = ((currentStep + 1) / steps.length) * 100

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return selectedRole !== null
      case 1:
        return selectedSkills.length > 0
      case 2:
        return selectedExperience !== null
      case 3:
        return bio.length > 0
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      localStorage.setItem("onboardingDone", "true")
      router("/dashboard")
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    )
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <MorphingBlob />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--gradient-primary)" }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center">
              <motion.div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-all",
                  index <= currentStep
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
                animate={{
                  scale: index === currentStep ? 1.1 : 1,
                }}
              >
                {index + 1}
              </motion.div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-12 h-0.5 transition-colors",
                    index < currentStep ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass p-8 rounded-2xl"
          >
            {/* Step 1: Role Selection */}
            {currentStep === 0 && (
              <div>
                <h2 className="font-display font-bold text-2xl mb-2 text-center">
                  What&apos;s your primary role?
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  Choose the role that best describes your expertise
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {roles.map((role, index) => {
                    const Icon = role.icon
                    const isSelected = selectedRole === role.id
                    return (
                      <motion.button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={cn(
                          "relative p-6 rounded-xl text-left transition-all",
                          isSelected
                            ? "bg-primary/10 ring-2 ring-primary"
                            : "glass hover:bg-muted/50"
                        )}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isSelected && (
                          <motion.div
                            className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
                            style={{
                              background: "var(--gradient-primary)",
                              filter: "blur(10px)",
                            }}
                            layoutId="role-glow"
                          />
                        )}
                        <div
                          className={cn(
                            "w-12 h-12 rounded-lg flex items-center justify-center mb-3",
                            isSelected ? "gradient-btn" : "bg-muted"
                          )}
                        >
                          <Icon className={cn("w-6 h-6", isSelected ? "text-white" : `text-${role.color}`)} />
                        </div>
                        <div className="font-medium">{role.label}</div>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Skills Selection */}
            {currentStep === 1 && (
              <div>
                <h2 className="font-display font-bold text-2xl mb-2 text-center">
                  Select your skills
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  Choose all that apply ({selectedSkills.length} selected)
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {skills.map((skill, index) => {
                    const isSelected = selectedSkills.includes(skill)
                    return (
                      <motion.button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-medium transition-all",
                          isSelected
                            ? "gradient-btn text-white"
                            : "glass hover:bg-muted/50"
                        )}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.02 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {skill}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Experience Level */}
            {currentStep === 2 && (
              <div>
                <h2 className="font-display font-bold text-2xl mb-2 text-center">
                  What&apos;s your experience level?
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  This helps us find the right teammates for you
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {experienceLevels.map((level, index) => {
                    const isSelected = selectedExperience === level.id
                    return (
                      <motion.button
                        key={level.id}
                        onClick={() => setSelectedExperience(level.id)}
                        className={cn(
                          "relative p-6 rounded-xl text-center transition-all",
                          isSelected
                            ? "bg-primary/10 ring-2 ring-primary"
                            : "glass hover:bg-muted/50"
                        )}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="text-3xl mb-2">{level.emoji}</div>
                        <div className="font-medium mb-1">{level.label}</div>
                        <div className="text-xs text-muted-foreground">{level.description}</div>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Profile Details */}
            {currentStep === 3 && (
              <div>
                <h2 className="font-display font-bold text-2xl mb-2 text-center">
                  Complete your profile
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  Tell potential teammates a bit about yourself
                </p>
                <div className="space-y-6">
                  {/* Avatar upload */}
                  <div className="flex justify-center">
                    <motion.div
                      className="w-24 h-24 rounded-full glass flex items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    </motion.div>
                  </div>

                  {/* Bio */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <Textarea
                      placeholder="Tell us about yourself, your interests, and what you're looking for in a team..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="bg-muted/50 border-border/50 min-h-[120px] resize-none"
                    />
                  </div>

                  {/* GitHub URL */}
                  <div>
                    <label className="block text-sm font-medium mb-2">GitHub Profile (optional)</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="url"
                        placeholder="https://github.com/username"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        className="pl-10 bg-muted/50 border-border/50"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="border-border/50 hover:bg-muted/50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="gradient-btn border-0 text-white"
          >
            {currentStep === steps.length - 1 ? "Complete Setup" : "Continue"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}