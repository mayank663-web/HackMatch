import { useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  X,
  Star,
  Heart,
  MapPin,
  Globe,
  ChevronDown,
  ChevronUp,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeartsBg } from "@/components/backgrounds";
import { cn } from "@/lib/utils";

const profiles = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "UI/UX Designer",
    location: "San Francisco, CA",
    bio: "Passionate about creating beautiful, accessible interfaces. Love working on AI products and bringing data to life through visualization.",
    skills: [
      "Figma",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "User Research",
    ],
    matchScore: 94,
    experience: "Advanced",
    hackathonPref: "AI/ML",
    github: "sarahchen",
    initials: "SC",
    gradient: "from-rose to-violet",
    compatibility: [
      { skill: "Design", value: 95 },
      { skill: "Frontend", value: 85 },
      { skill: "Communication", value: 90 },
    ],
    aiExplanation:
      "Sarah's design expertise perfectly complements your technical skills. Her experience with AI products aligns with your interests, and her communication style matches your collaborative approach.",
  },
  {
    id: 2,
    name: "Alex Kim",
    role: "Backend Developer",
    location: "Seattle, WA",
    bio: "Building scalable systems and APIs. Interested in distributed systems, Kubernetes, and making developers' lives easier.",
    skills: ["Python", "Go", "PostgreSQL", "Kubernetes", "AWS"],
    matchScore: 88,
    experience: "Expert",
    hackathonPref: "DevTools",
    github: "alexkim",
    initials: "AK",
    gradient: "from-cyan to-blue-500",
    compatibility: [
      { skill: "Backend", value: 92 },
      { skill: "DevOps", value: 88 },
      { skill: "Problem Solving", value: 85 },
    ],
    aiExplanation:
      "Alex brings strong backend expertise that would balance your frontend focus. Their systems thinking and experience with scalable architectures would strengthen your team significantly.",
  },
  {
    id: 3,
    name: "Jordan Lee",
    role: "ML Engineer",
    location: "Austin, TX",
    bio: "Training models by day, playing music by night. Love NLP and building AI that actually helps people.",
    skills: ["PyTorch", "TensorFlow", "Python", "LangChain", "OpenAI API"],
    matchScore: 91,
    experience: "Advanced",
    hackathonPref: "AI/ML",
    github: "jordanlee",
    initials: "JL",
    gradient: "from-emerald to-teal-400",
    compatibility: [
      { skill: "ML/AI", value: 94 },
      { skill: "Data Science", value: 90 },
      { skill: "Innovation", value: 88 },
    ],
    aiExplanation:
      "Jordan's ML expertise combined with your development skills could create powerful AI applications. Their focus on practical AI solutions matches your hackathon goals.",
  },
  {
    id: 4,
    name: "Maya Patel",
    role: "Full Stack Developer",
    location: "New York, NY",
    bio: "From database to UI, I love building end-to-end. Currently exploring Web3 and decentralized applications.",
    skills: ["TypeScript", "Next.js", "Solidity", "GraphQL", "MongoDB"],
    matchScore: 86,
    experience: "Intermediate",
    hackathonPref: "Web3",
    github: "mayapatel",
    initials: "MP",
    gradient: "from-amber to-orange-400",
    compatibility: [
      { skill: "Full Stack", value: 88 },
      { skill: "Web3", value: 82 },
      { skill: "Versatility", value: 90 },
    ],
    aiExplanation:
      "Maya's full-stack versatility would add flexibility to your team. Her Web3 experience opens new hackathon opportunities and her TypeScript skills align with your codebase.",
  },
];

function SwipeCard({ profile, onSwipe, isTop }) {
  const [showExplanation, setShowExplanation] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = useCallback(
    (_, info) => {
      if (info.offset.x > 100) {
        onSwipe("right");
      } else if (info.offset.x < -100) {
        onSwipe("left");
      }
    },
    [onSwipe],
  );

  const scoreColor =
    profile.matchScore >= 90
      ? "text-emerald bg-emerald/20"
      : profile.matchScore >= 80
        ? "text-amber bg-amber/20"
        : "text-rose bg-rose/20";

  return (
    <motion.div
      className="absolute w-full"
      style={{ x, rotate, zIndex: isTop ? 10 : 1 }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ scale: isTop ? 1 : 0.95, y: isTop ? 0 : 10 }}
      animate={{ scale: isTop ? 1 : 0.95, y: isTop ? 0 : 10 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="glass rounded-2xl overflow-hidden max-w-[400px] mx-auto">
        {/* Gradient header bar */}
        <div className="h-1 relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div className="absolute inset-0 shimmer" />
        </div>

        <div className="p-6 relative">
          {/* LIKE/NOPE stamps */}
          <motion.div
            className="absolute top-8 right-8 px-4 py-2 border-4 border-emerald text-emerald font-bold text-2xl rotate-12 rounded-lg"
            style={{ opacity: likeOpacity }}
          >
            LIKE
          </motion.div>
          <motion.div
            className="absolute top-8 left-8 px-4 py-2 border-4 border-rose text-rose font-bold text-2xl -rotate-12 rounded-lg"
            style={{ opacity: nopeOpacity }}
          >
            NOPE
          </motion.div>

          {/* Match score badge */}
          <div className="absolute top-4 right-4">
            <motion.div
              className={cn(
                "px-3 py-1 rounded-full text-sm font-bold",
                scoreColor,
              )}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {profile.matchScore}% Match
            </motion.div>
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <motion.div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${profile.gradient} flex items-center justify-center text-white text-xl font-bold`}
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(139, 92, 246, 0.4)",
                    "0 0 0 10px rgba(139, 92, 246, 0)",
                    "0 0 0 0 rgba(139, 92, 246, 0)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {profile.initials}
              </motion.div>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl">{profile.name}</h3>
              <p className="text-cyan font-medium">{profile.role}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {profile.location}
              </p>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-muted-foreground mb-4">{profile.bio}</p>

          {/* Skills */}
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-3 py-1 rounded-full text-xs glass"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Compatibility bars */}
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Compatibility</h4>
            <div className="space-y-2">
              {profile.compatibility.map((item, index) => (
                <div key={item.skill} className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-20">
                    {item.skill}
                  </span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "var(--gradient-primary)" }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    />
                  </div>
                  <span className="text-xs font-medium w-8">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick info */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <span>{profile.experience}</span>
            <span>•</span>
            <span>{profile.hackathonPref}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" />
              {profile.github}
            </span>
          </div>

          {/* AI Explanation */}
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="w-full glass rounded-xl p-3 text-left hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet" />
                <span className="text-sm font-medium">
                  AI Match Explanation
                </span>
              </div>
              {showExplanation ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
            <AnimatePresence>
              {showExplanation && (
                <motion.p
                  className="text-xs text-muted-foreground mt-2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {profile.aiExplanation}
                </motion.p>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function SwipePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeHistory, setSwipeHistory] = useState([]);

  const handleSwipe = (direction) => {
    const currentProfile = profiles[currentIndex];

    setSwipeHistory((prev) => [
      ...prev,
      { profile: currentProfile, action: direction },
    ]);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSwipeHistory([]);
  };

  const handleUndo = () => {
    if (currentIndex === 0) return;
    setCurrentIndex((prev) => prev - 1);
    setSwipeHistory((prev) => prev.slice(0, -1));
  };

  const remainingProfiles = profiles.slice(currentIndex);
  const isAllDone = currentIndex >= profiles.length;

  return (
    <div className="relative min-h-screen p-6 lg:p-8 flex flex-col items-center justify-center">
      <HeartsBg />

      <div className="relative z-10 w-full max-w-lg mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-bold text-2xl md:text-3xl mb-2">
            Find Teammates
          </h1>
          <p className="text-muted-foreground">
            {isAllDone
              ? "You've seen all profiles!"
              : `${profiles.length - currentIndex} potential matches remaining`}
          </p>
        </motion.div>

        {/* Card Stack */}
        <div className="relative h-[580px] mb-8">
          <AnimatePresence>
            {isAllDone ? (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center glass rounded-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <motion.div
                  className="w-24 h-24 rounded-full gradient-btn flex items-center justify-center mb-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-12 h-12 text-white" />
                </motion.div>
                <h2 className="font-display font-bold text-xl mb-2">
                  All Caught Up!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Check back later for more matches
                </p>
                <Button
                  onClick={handleReset}
                  className="gradient-btn border-0 text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Start Over
                </Button>
              </motion.div>
            ) : (
              remainingProfiles
                .slice(0, 2)
                .reverse()
                .map((profile, index) => (
                  <SwipeCard
                    key={profile.id}
                    profile={profile}
                    onSwipe={handleSwipe}
                    isTop={index === remainingProfiles.slice(0, 2).length - 1}
                  />
                ))
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        {!isAllDone && (
          <motion.div
            className="flex items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              className="w-14 h-14 rounded-full border-2 border-rose flex items-center justify-center text-rose hover:bg-rose/10 transition-colors"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={() => handleSwipe("left")}
            >
              <X className="w-6 h-6" />
            </motion.button>
            <motion.button
              className="w-12 h-12 rounded-full border-2 border-amber flex items-center justify-center text-amber hover:bg-amber/10 transition-colors"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={() => handleSwipe("superlike")}
            >
              <Star className="w-5 h-5" />
            </motion.button>
            <motion.button
              className="w-14 h-14 rounded-full gradient-btn flex items-center justify-center text-white"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={() => handleSwipe("right")}
            >
              <Heart className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}

        {swipeHistory.length > 0 && !isAllDone && (
          <motion.div
            className="flex justify-center mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.button
              onClick={handleUndo}
              className="flex items-center gap-2 px-5 py-2 rounded-full glass border border-border/50 text-sm font-medium hover:bg-muted/40 transition-all"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
            >
              <RotateCcw className="w-4 h-4 text-cyan" />
              <span className="gradient-text">Undo Last Swipe</span>
            </motion.button>
          </motion.div>
        )}

        {/* Reset button */}
        {swipeHistory.length > 0 && !isAllDone && (
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <button
              onClick={handleReset}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <RotateCcw className="w-4 h-4 inline mr-1" />
              Reset
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
