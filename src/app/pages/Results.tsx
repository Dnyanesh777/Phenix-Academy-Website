import { Trophy, Award, TrendingUp, Star, Filter } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function Results() {
  return (
    <div>
      <PageHeader />
      <ResultStats />
      <ToppersGallery />
      <AchievementCards />
      <NewspaperRecognition />
    </div>
  );
}

function PageHeader() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-sky-800 to-blue-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-block bg-orange-500/20 backdrop-blur-sm border border-orange-400/30 px-4 py-2 rounded-full mb-6">
            <span className="text-orange-300 text-sm">🏆 Celebrating Excellence</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Results & Achievements</h1>
          <p className="text-xl text-gray-200">
            Proud of our students who continue to set new benchmarks
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ResultStats() {
  const stats = [
    { number: "500+", label: "Top Selections (2025)", icon: Trophy, color: "from-yellow-400 to-orange-500" },
    { number: "98%", label: "Success Rate", icon: TrendingUp, color: "from-green-400 to-emerald-600" },
    { number: "50+", label: "Top 100 Ranks", icon: Award, color: "from-sky-400 to-blue-600" },
    { number: "15+", label: "Top 10 Ranks", icon: Star, color: "from-purple-400 to-pink-600" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-8 text-center shadow-lg"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <p className="text-4xl text-blue-900 mb-2">{stat.number}</p>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToppersGallery() {
  const [selectedYear, setSelectedYear] = useState("2025");

  const toppers = [
    {
      name: "Priya Sharma",
      exam: "JEE Advanced",
      rank: "AIR 47",
      year: "2025",
      percentage: "99.8%",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Rahul Deshmukh",
      exam: "NEET",
      rank: "AIR 124",
      year: "2025",
      percentage: "99.5%",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Anjali Patil",
      exam: "MHT-CET",
      rank: "State Rank 15",
      year: "2025",
      percentage: "99.7%",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Siddharth Kulkarni",
      exam: "12th Boards",
      rank: "99.2%",
      year: "2025",
      percentage: "99.2%",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Neha Jadhav",
      exam: "JEE Mains",
      rank: "99.6 Percentile",
      year: "2025",
      percentage: "99.6%",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Arjun Mehta",
      exam: "NEET",
      rank: "AIR 287",
      year: "2025",
      percentage: "99.3%",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWQ7ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Our Toppers</h2>
          <p className="text-lg text-gray-600 mb-6">Celebrating academic excellence</p>

          {/* Year Filter */}
          <div className="flex justify-center gap-2 flex-wrap">
            {["2025", "2024", "2023"].map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-6 py-2 rounded-lg transition-all ${
                  selectedYear === year
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {toppers.map((topper, index) => (
            <motion.div
              key={topper.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={topper.image}
                  alt={topper.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm shadow-lg">
                  🏆 {topper.percentage}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl text-blue-900 mb-2">{topper.name}</h3>
                <p className="text-sky-600 mb-1">{topper.exam}</p>
                <p className="text-2xl text-orange-600">{topper.rank}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCards() {
  const achievements = [
    {
      title: "JEE Advanced 2025",
      stats: "120+ Selections",
      description: "Students selected in IITs across India",
      icon: Trophy,
    },
    {
      title: "NEET 2025",
      stats: "180+ Selections",
      description: "Students admitted to top medical colleges",
      icon: Award,
    },
    {
      title: "MHT-CET 2025",
      stats: "150+ Top 1000",
      description: "Students in state-level top ranks",
      icon: Star,
    },
    {
      title: "Board Exams 2025",
      stats: "95% Above 90%",
      description: "Students scored above 90% in boards",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Exam-Wise Performance</h2>
          <p className="text-lg text-gray-600">Outstanding results across all competitive exams</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <achievement.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl text-blue-900 mb-2">{achievement.title}</h3>
              <p className="text-3xl text-orange-600 mb-2">{achievement.stats}</p>
              <p className="text-gray-600 text-sm">{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewspaperRecognition() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Media Recognition</h2>
          <p className="text-lg text-gray-600">Featured in leading newspapers and publications</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl text-blue-900 mb-2">Times of India Recognition</h3>
                <p className="text-gray-600 mb-2">
                  "Phenix Academy sets new benchmark with record JEE Advanced selections"
                </p>
                <p className="text-sm text-gray-500">March 2025</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h3 className="text-xl text-blue-900 mb-2">Education Today Feature</h3>
                <p className="text-gray-600 mb-2">
                  "How Phenix Academy transformed NEET preparation in Pune"
                </p>
                <p className="text-sm text-gray-500">April 2025</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
