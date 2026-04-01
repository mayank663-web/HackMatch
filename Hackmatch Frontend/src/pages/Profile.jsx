import { motion } from "framer-motion";
import {
  Edit,
  Globe,
  Briefcase,
  MessageCircle,
  Code,
  Trophy,
  Heart,
  Star,
  X,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { OrbitBg } from "@/components/backgrounds";
import { useEffect, useState } from "react";

const stats = [
  { label: "Projects", value: 24, color: "cyan", icon: Code },
  { label: "Hackathons", value: 12, color: "amber", icon: Trophy },
  { label: "Matches", value: 156, color: "rose", icon: Heart },
];

const defaultSkills = [
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Figma", category: "design" },
  { name: "AI/ML", category: "other" },
  { name: "LangChain", category: "other" },
];

const achievements = [
  {
    emoji: "🏆",
    title: "Hackathon Winner",
    description: "Won 3 hackathons",
    unlocked: true,
  },
  {
    emoji: "🌟",
    title: "Rising Star",
    description: "Top 10% matches",
    unlocked: true,
  },
  {
    emoji: "🤝",
    title: "Team Player",
    description: "Formed 5+ teams",
    unlocked: true,
  },
  {
    emoji: "🔥",
    title: "On Fire",
    description: "7-day streak",
    unlocked: false,
  },
];

const activityData = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 80 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 75 },
  { day: "Sat", value: 55 },
  { day: "Sun", value: 40 },
];

function WaveBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          fill="hsl(var(--violet) / 0.3)"
          animate={{
            d: [
              "M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,128L48,144C96,160,192,192,288,186.7C384,181,480,139,576,128C672,117,768,139,864,165.3C960,192,1056,224,1152,213.3C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        <motion.path
          d="M0,192L48,181.3C96,171,192,149,288,154.7C384,160,480,192,576,197.3C672,203,768,181,864,165.3C960,149,1056,139,1152,154.7C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          fill="hsl(var(--rose) / 0.2)"
          animate={{
            d: [
              "M0,192L48,181.3C96,171,192,149,288,154.7C384,160,480,192,576,197.3C672,203,768,181,864,165.3C960,149,1056,139,1152,154.7C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,224L48,218.7C96,213,192,203,288,181.3C384,160,480,128,576,133.3C672,139,768,181,864,192C960,203,1056,181,1152,170.7C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        <motion.path
          d="M0,256L48,245.3C96,235,192,213,288,218.7C384,224,480,256,576,261.3C672,267,768,245,864,234.7C960,224,1056,224,1152,229.3C1248,235,1344,245,1392,250.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          fill="hsl(var(--cyan) / 0.15)"
          animate={{
            d: [
              "M0,256L48,245.3C96,235,192,213,288,218.7C384,224,480,256,576,261.3C672,267,768,245,864,234.7C960,224,1056,224,1152,229.3C1248,235,1344,245,1392,250.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,288L48,277.3C96,267,192,245,288,240C384,235,480,245,576,250.7C672,256,768,256,864,245.3C960,235,1056,213,1152,213.3C1248,213,1344,235,1392,245.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
}

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "Mayank",
    role: "Full Stack Developer",
    bio: "on my way to create the virtual world",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [skills, setSkills] = useState(defaultSkills);
  const [newSkill, setNewSkill] = useState("");

  const handleSave = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    localStorage.setItem("skills", JSON.stringify(skills));
    setIsEditing(false);
  };

  const addSkill = () => {
    if (!newSkill.trim()) return;
    setSkills([...skills, { name: newSkill }]);
    setNewSkill("");
  };

  const removeSkill = (name) => {
    setSkills(skills.filter((s) => s.name !== name));
  };

  useEffect(() => {
    const savedProfile = localStorage.getItem("profile");
    const savedSkills = localStorage.getItem("skills");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
    if (savedSkills) {
      setSkills(JSON.parse(savedSkills));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  return (
    <div className="relative min-h-screen p-6 lg:p-8">
      <OrbitBg />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.div
          className="relative glass rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <WaveBackground />
          <div className="relative z-10 p-8 pt-16 text-center">
            {/* Avatar */}
            <motion.div
              className="relative w-24 h-24 mx-auto mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="w-full h-full rounded-full bg-linear-to-br from-cyan via-violet to-rose flex items-center justify-center text-white text-3xl font-bold">
                {profile.name.charAt(0)}
              </div>
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyan"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [1, 0, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Name & Role */}
            {isEditing ? (
              <input
                className="font-display font-bold text-2xl mb-1 text-center bg-transparent outline-none border-b"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
              />
            ) : (
              <h1 className="font-display font-bold text-2xl mb-1">
                {profile.name}
              </h1>
            )}

            {isEditing ? (
              <input
                className="text-center text-cyan bg-transparent outline-none border-b"
                value={profile.role}
                onChange={(e) =>
                  setProfile({ ...profile, role: e.target.value })
                }
              />
            ) : (
              <p className="text-cyan font-medium mb-2">{profile.role}</p>
            )}

            {isEditing ? (
              <motion.textarea
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="
                    w-full max-w-md mx-auto mb-4
                    px-4 py-3
                    rounded-xl
                    bg-muted/40 backdrop-blur-md
                    border border-border/50
                    text-sm text-foreground
                    placeholder:text-muted-foreground
                    outline-none
                    transition-all duration-300
                    focus:border-primary
                    focus:ring-2 focus:ring-primary/30
                    focus:bg-muted/60
                     resize-none
                  "
                rows={3}
                value={profile.bio}
                onChange={(e) =>
                  setProfile({ ...profile, bio: e.target.value })
                }
              />
            ) : (
              <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
                {profile.bio}
              </p>
            )}

            {/* Social Links */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
              >
                <Globe className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
              >
                <Briefcase className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
              >
                <MessageCircle className="w-5 h-5" />
              </Button>
            </div>

            {/* Edit Profile Button */}
            {isEditing ? (
              <Button onClick={handleSave} variant="outline">
                Save Profile
              </Button>
            ) : (
              <Button onClick={() => setIsEditing(true)} variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-3 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Icon
                  className={`w-6 h-6 mx-auto mb-2 ${
                    stat.color === "cyan"
                      ? "text-cyan"
                      : stat.color === "amber"
                        ? "text-amber"
                        : "text-rose"
                  }`}
                />
                <div className="font-display font-bold text-2xl">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Skills Section */}
        <motion.div
          className="glass rounded-xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-display font-semibold text-lg mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <motion.span
                key={skill.name}
                className="px-4 py-2 rounded-full text-sm glass border border-primary/20 hover:border-primary/40 transition-colors cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.03 }}
                whileHover={{ scale: 1.05 }}
              >
                {skill.name}
                {isEditing && (
                  <span
                    onClick={() => removeSkill(skill.name)}
                    className="text-rose cursor-pointer text-xs hover:scale-110"
                  >
                    ✕
                  </span>
                )}
              </motion.span>
            ))}
            {isEditing && (
              <div className="mt-4 flex gap-2 justify-center w-full">
                <input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add skill..."
                  className="px-3 py-1 rounded-md bg-muted border border-border/50 text-sm outline-none"
                />
                <Button onClick={addSkill} size="sm">
                  Add
                </Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          className="glass rounded-xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="font-display font-semibold text-lg mb-4">
            Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                className={`relative rounded-xl p-4 text-center transition-all ${
                  achievement.unlocked
                    ? "glass border border-amber/30"
                    : "bg-muted/30 opacity-50"
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
              >
                {achievement.unlocked && (
                  <Star className="absolute top-2 right-2 w-4 h-4 text-amber" />
                )}
                <div className="text-3xl mb-2">{achievement.emoji}</div>
                <div className="font-medium text-sm">{achievement.title}</div>
                <div className="text-xs text-muted-foreground">
                  {achievement.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Activity Graph */}
        <motion.div
          className="glass rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="font-display font-semibold text-lg mb-4">
            Weekly Activity
          </h2>
          <div className="flex items-end justify-between gap-2 h-32">
            {activityData.map((data, index) => (
              <div
                key={data.day}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <motion.div
                  className="w-full rounded-t-md"
                  style={{ background: "var(--gradient-primary)" }}
                  initial={{ height: 0 }}
                  animate={{ height: `${data.value}%` }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                />
                <span className="text-xs text-muted-foreground">
                  {data.day}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
