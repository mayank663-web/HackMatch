import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Users, Clock, Flame, Trophy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SparklesBg } from "@/components/backgrounds";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const domains = [
  "All",
  "AI/ML",
  "Web3",
  "FinTech",
  "HealthTech",
  "Gaming",
  "Climate",
];

const domainColors = {
  "AI/ML": "violet",
  Web3: "cyan",
  FinTech: "emerald",
  HealthTech: "rose",
  Gaming: "amber",
  Climate: "emerald",
};

const hackathons = [
  {
    id: "1",
    name: "AI Builders Global Hack",
    date: "Apr 15-17, 2024",
    location: "San Francisco, CA",
    teams: 250,
    prize: "$50,000",
    deadline: "5 days left",
    domain: "AI/ML",
    status: "open",
    hot: true,
    featured: true,
  },
  {
    id: "2",
    name: "Web3 Summit Hackathon",
    date: "Apr 22-24, 2024",
    location: "Miami, FL",
    teams: 180,
    prize: "$30,000",
    deadline: "12 days left",
    domain: "Web3",
    status: "open",
  },
  {
    id: "3",
    name: "FinTech Innovation Challenge",
    date: "May 1-3, 2024",
    location: "New York, NY",
    teams: 120,
    prize: "$25,000",
    deadline: "20 days left",
    domain: "FinTech",
    status: "open",
  },
  {
    id: "4",
    name: "HealthTech for Good",
    date: "May 10-12, 2024",
    location: "Boston, MA",
    teams: 90,
    prize: "$20,000",
    deadline: "29 days left",
    domain: "HealthTech",
    status: "open",
    hot: true,
  },
  {
    id: "5",
    name: "GameDev Jam 2024",
    date: "May 20-22, 2024",
    location: "Los Angeles, CA",
    teams: 200,
    prize: "$15,000",
    deadline: "39 days left",
    domain: "Gaming",
    status: "open",
  },
  {
    id: "6",
    name: "Climate Action Hack",
    date: "June 1-3, 2024",
    location: "Seattle, WA",
    teams: 150,
    prize: "$35,000",
    deadline: "2 days left",
    domain: "Climate",
    status: "closing",
  },
  {
    id: "7",
    name: "AI Creative Challenge",
    date: "Mar 15-17, 2024",
    location: "Austin, TX",
    teams: 300,
    prize: "$40,000",
    deadline: "Ended",
    domain: "AI/ML",
    status: "closed",
  },
];

const featuredHackathon = hackathons.find((h) => h.featured);

export default function HackathonsPage() {
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const filteredHackathons = hackathons.filter((h) => {
    const matchesDomain =
      selectedDomain === "All" || h.domain === selectedDomain;
    const matchesSearch = h.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim());
    return matchesDomain && matchesSearch && !h.featured;
  });

  return (
    <div className="relative min-h-screen p-6 lg:p-8">
      <SparklesBg />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-bold text-2xl md:text-3xl mb-2">
            Discover Hackathons
          </h1>
          <p className="text-muted-foreground">
            Find the perfect hackathon and build something amazing
          </p>
        </motion.div>

        {/* Featured Hackathon */}
        {featuredHackathon && (
          <motion.div
            className="relative glass rounded-2xl p-6 mb-8 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="absolute inset-0 shimmer pointer-events-none" />
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-medium gradient-btn text-white">
                Featured
              </span>
            </div>
            <div className="relative z-10 pt-12 md:pt-0 md:flex md:items-center md:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-6 h-6 text-amber" />
                  <h2 className="font-display font-bold text-2xl">
                    {featuredHackathon.name}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span>{featuredHackathon.date}</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {featuredHackathon.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {featuredHackathon.teams} teams
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-display font-bold gradient-text">
                    {featuredHackathon.prize}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs bg-emerald/20 text-emerald font-medium">
                    {featuredHackathon.deadline}
                  </span>
                </div>
              </div>
              <Button
                className="mt-4 md:mt-0 gradient-btn border-0 text-white"
                onClick={() => navigate(`/hackathon/${featuredHackathon.id}`)}
              >
                Register Now
              </Button>
            </div>
          </motion.div>
        )}

        {/* Search */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search hackathons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/50 border-border/50"
            />
          </div>
        </motion.div>

        {/* Domain Filters */}
        <motion.div
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {domains.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                selectedDomain === domain
                  ? "gradient-btn text-white"
                  : "glass hover:bg-muted/50",
              )}
            >
              {domain}
            </button>
          ))}
        </motion.div>

        {/* Hackathon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHackathons.map((hackathon, index) => {
            const domainColor = domainColors[hackathon.domain] || "violet";
            return (
              <motion.div
                key={hackathon.id}
                className="glass rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                {/* Color bar */}
                <div
                  className={cn(
                    "h-1",
                    domainColor === "violet" && "bg-violet",
                    domainColor === "cyan" && "bg-cyan",
                    domainColor === "emerald" && "bg-emerald",
                    domainColor === "rose" && "bg-rose",
                    domainColor === "amber" && "bg-amber",
                  )}
                />

                <div className="p-5">
                  {/* Badges */}
                  <div className="flex items-center justify-between mb-3">
                    {hackathon.hot && (
                      <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-amber/20 text-amber font-medium">
                        <Flame className="w-3 h-3" />
                        Hot
                      </span>
                    )}
                    {!hackathon.hot && <div />}
                    <span
                      className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        hackathon.status === "open" &&
                          "bg-emerald/20 text-emerald",
                        hackathon.status === "closing" &&
                          "bg-amber/20 text-amber",
                        hackathon.status === "closed" && "bg-rose/20 text-rose",
                      )}
                    >
                      {hackathon.status === "open" && "Open"}
                      {hackathon.status === "closing" && "Closing Soon"}
                      {hackathon.status === "closed" && "Closed"}
                    </span>
                  </div>

                  {/* Name & Date */}
                  <h3 className="font-display font-semibold text-lg mb-1">
                    {hackathon.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {hackathon.date}
                  </p>

                  {/* Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {hackathon.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {hackathon.teams} teams registered
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {hackathon.deadline}
                    </div>
                  </div>

                  {/* Prize & Action */}
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-lg gradient-text">
                      {hackathon.prize}
                    </span>
                    <Button
                      size="sm"
                      variant={
                        hackathon.status === "closed" ? "outline" : "default"
                      }
                      className={
                        hackathon.status !== "closed"
                          ? "gradient-btn border-0 text-white"
                          : "border-border/50"
                      }
                      disabled={hackathon.status === "closed"}
                      onClick={() => navigate(`/hackathon/${hackathon.id}`)}
                    >
                      {hackathon.status === "closed"
                        ? "View Results"
                        : "View Details"}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        {filteredHackathons.length === 0 && (
          <div className="text-center mt-10 text-muted-foreground">
            No hackathons found 😔
          </div>
        )}
      </div>
    </div>
  );
}
