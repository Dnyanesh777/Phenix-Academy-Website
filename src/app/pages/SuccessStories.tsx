import { Play, Award, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export function SuccessStories() {
  return (
    <div>
      <PageHeader />
      <VideoTestimonials />
      <StudentAchievements />
      <MotivationalJourneys />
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
            <span className="text-orange-300 text-sm">✨ Inspiring Stories</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Success Stories</h1>
          <p className="text-xl text-gray-200">
            Real students, real results, real transformations
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function VideoTestimonials() {
  const videos = [
    {
      title: "Priya's Journey to IIT",
      student: "Priya Sharma - JEE AIR 47",
      thumbnail: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "From Struggle to Success",
      student: "Rahul Deshmukh - NEET AIR 124",
      thumbnail: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "My Dream of AIIMS",
      student: "Anjali Patil - State Rank 15",
      thumbnail: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Beyond Expectations",
      student: "Siddharth Kulkarni - 99.2%",
      thumbnail: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Engineering Dreams Come True",
      student: "Neha Jadhav - 99.6 Percentile",
      thumbnail: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Medical College Achievement",
      student: "Arjun Mehta - AIR 287",
      thumbnail: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Video Testimonials</h2>
          <p className="text-lg text-gray-600">Hear directly from our successful students</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <p className="text-sm mb-1">{video.student}</p>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg text-blue-900">{video.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentAchievements() {
  const achievements = [
    {
      name: "Priya Sharma",
      achievement: "JEE Advanced AIR 47",
      journey: "Started from 60% in 10th, achieved top 50 rank in JEE Advanced through consistent effort and guidance from Phenix Academy.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "Phenix Academy didn't just teach me concepts, they taught me how to think and approach problems strategically.",
    },
    {
      name: "Rahul Deshmukh",
      achievement: "NEET AIR 124",
      journey: "Overcame initial struggles in Biology and Chemistry to secure a top rank through dedicated mentorship and practice.",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "The faculty here understood my weaknesses and helped me turn them into strengths.",
    },
    {
      name: "Anjali Patil",
      achievement: "MHT-CET State Rank 15",
      journey: "Balanced board exams and competitive preparation seamlessly with the academy's integrated approach.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "The study material and test series were exactly what I needed to excel in MHT-CET.",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Student Achievement Cards</h2>
          <p className="text-lg text-gray-600">Transformational journeys of our students</p>
        </div>

        <div className="space-y-8">
          {achievements.map((student, index) => (
            <motion.div
              key={student.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-2 p-6 md:p-8">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-blue-900 mb-1">{student.name}</h3>
                      <p className="text-xl text-orange-600">{student.achievement}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{student.journey}</p>
                  <blockquote className="border-l-4 border-sky-500 pl-4 italic text-gray-700">
                    "{student.quote}"
                  </blockquote>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MotivationalJourneys() {
  const journeys = [
    {
      title: "From Average to Excellence",
      description: "How consistent effort and proper guidance transformed academic performance",
      icon: TrendingUp,
      stories: ["Improved from 70% to 95%", "Developed problem-solving skills", "Built exam temperament"],
    },
    {
      title: "Overcoming Challenges",
      description: "Success stories of students who overcame initial setbacks",
      icon: Award,
      stories: ["Conquered exam anxiety", "Mastered difficult subjects", "Achieved dream college"],
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Motivational Success Journeys</h2>
          <p className="text-lg text-gray-600">Every student has a unique story of transformation</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {journeys.map((journey, index) => (
            <motion.div
              key={journey.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-8 shadow-lg"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                <journey.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl text-blue-900 mb-3">{journey.title}</h3>
              <p className="text-gray-600 mb-4">{journey.description}</p>
              <ul className="space-y-2">
                {journey.stories.map((story, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                    {story}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
