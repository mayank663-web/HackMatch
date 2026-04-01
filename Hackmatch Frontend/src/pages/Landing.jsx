"use client"

import { motion } from "framer-motion"
import {Link, Navigate, useNavigate} from "react-router-dom"
import { Zap, ArrowRight, Sparkles, Users, Trophy, Code } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GradientOrbs, NetworkGraph } from "@/components/backgrounds"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Matching",
    description: "Our smart algorithm finds teammates who complement your skills perfectly.",
  },
  {
    icon: Users,
    title: "Build Dream Teams",
    description: "Connect with developers, designers, and innovators worldwide.",
  },
  {
    icon: Trophy,
    title: "Win Together",
    description: "Increase your chances of winning with balanced, synergetic teams.",
  },
  {
    icon: Code,
    title: "Skill Compatibility",
    description: "Match based on technical skills, experience level, and working style.",
  },
]

const stats = [
  { value: "10K+", label: "Active Hackers" },
  { value: "500+", label: "Teams Formed" },
  { value: "150+", label: "Hackathons" },
  { value: "95%", label: "Match Rate" },
]

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <GradientOrbs />

      {/* Header */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 py-4 lg:px-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl gradient-btn">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl gradient-text">HackMatch</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
            How it Works
          </a>
          <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">
            Login
          </Link>
          <Button className="gradient-btn border-0 text-white">
            <Link to="/login">Get Started</Link>
          </Button>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 lg:px-12 pt-20 pb-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Sparkles className="w-4 h-4 text-amber" />
              <span className="text-sm text-muted-foreground">AI-Powered Team Matching</span>
            </motion.div>

            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              Find Your Perfect{" "}
              <span className="gradient-text">Hackathon Team</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Connect with talented developers, designers, and innovators. 
              Our AI matches you with teammates who complement your skills 
              and share your passion for building amazing projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gradient-btn border-0 text-white group" onClick={() => navigate("/dashboard")}>
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-border/50 hover:bg-muted/50">
                <a href="#features">Learn More</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  <div className="font-display font-bold text-2xl gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Network Graph */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 glass rounded-3xl p-8">
                <NetworkGraph className="w-full h-full" />
              </div>
              {/* Floating cards */}
              <motion.div
                className="absolute -top-4 -left-4 glass px-4 py-3 rounded-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan to-violet flex items-center justify-center text-white text-xs font-bold">
                    JD
                  </div>
                  <div>
                    <div className="text-sm font-medium">John Doe</div>
                    <div className="text-xs text-cyan">Frontend Dev</div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -right-4 glass px-4 py-3 rounded-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose to-amber flex items-center justify-center text-white text-xs font-bold">
                    AS
                  </div>
                  <div>
                    <div className="text-sm font-medium">Alice Smith</div>
                    <div className="text-xs text-rose">UI Designer</div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="absolute top-1/2 -right-8 glass px-3 py-2 rounded-lg"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="text-xs font-medium text-emerald">98% Match!</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 lg:px-12 py-24 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Why <span className="gradient-text">HackMatch</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We use advanced AI to create the perfect team chemistry for your next hackathon.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass p-6 hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl gradient-btn flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 lg:px-12 py-24">
        <motion.div
          className="max-w-4xl mx-auto text-center glass p-12 rounded-3xl relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 shimmer pointer-events-none" />
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 relative z-10">
            Ready to Find Your Dream Team?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto relative z-10">
            Join thousands of hackers who have found their perfect teammates through HackMatch.
          </p>
          <Button asChild size="lg" className="gradient-btn border-0 text-white relative z-10">
            <Link to="/login">
              <Sparkles className="mr-2 w-4 h-4" />
              Start Matching Now
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-12 py-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-display font-semibold gradient-text">HackMatch</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built with passion for the hackathon community.
          </p>
        </div>
      </footer>
    </div>
  )
}