import { Target, Eye, Heart, Users, Award, BookOpen } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  return (
    <div>
      <PageHeader />
      <StorySection />
      <VisionMission />
      <CoreValues />
      <JourneyTimeline />
      <FacultySection />
    </div>
  );
}

function PageHeader() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-sky-800 to-blue-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl mb-4"
        >
          About Phenix Academy
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-200"
        >
          Building Dreams, Shaping Futures Since 2011
        </motion.p>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl text-blue-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2011, Phenix Academy began with a simple yet powerful vision: to provide quality education and guidance to students aspiring for excellence in competitive examinations. What started as a small coaching center in Pune has now grown into one of the most trusted names in the education sector.
              </p>
              <p>
                Over the past 15 years, we have mentored over 5,000 students, helping them achieve their dreams of getting into premier institutions across India. Our success is built on the foundation of experienced faculty, comprehensive study material, and a student-first approach.
              </p>
              <p>
                Today, Phenix Academy stands as a testament to dedication, hard work, and the transformative power of quality education. We continue to evolve, adapting to changing exam patterns while maintaining our core values of excellence and integrity.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1621192754911-ffe0d95929dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMG1vZGVybiUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzkxODU5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Phenix Academy Building"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  const items = [
    {
      icon: Eye,
      title: "Our Vision",
      description: "To be the most trusted and preferred coaching institute in India, known for transforming students into successful professionals and responsible citizens.",
      color: "from-sky-500 to-blue-600",
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide world-class education, personalized mentorship, and a nurturing environment that empowers students to achieve their academic and career goals.",
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                <item.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl text-blue-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoreValues() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from teaching to student support.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We maintain the highest standards of honesty, transparency, and ethical conduct.",
    },
    {
      icon: Users,
      title: "Student-Centric",
      description: "Every decision we make is guided by what's best for our students' success.",
    },
    {
      icon: BookOpen,
      title: "Innovation",
      description: "We continuously adapt and innovate to provide the best learning experience.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Our Core Values</h2>
          <p className="text-lg text-gray-600">The principles that guide everything we do</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 text-center"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl text-blue-900 mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyTimeline() {
  const milestones = [
    { year: "2011", event: "Phenix Academy Founded", description: "Started with a small batch of 30 students" },
    { year: "2014", event: "Expansion", description: "Moved to larger premises, added JEE & NEET programs" },
    { year: "2017", event: "1000+ Students", description: "Crossed the milestone of mentoring 1000+ students" },
    { year: "2020", event: "Digital Transformation", description: "Introduced hybrid learning with smart classrooms" },
    { year: "2023", event: "Record Results", description: "400+ selections in top institutions" },
    { year: "2026", event: "15 Years of Excellence", description: "Continuing the legacy with 500+ selections" },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Our Journey</h2>
          <p className="text-lg text-gray-600">Milestones that shaped our story</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-sky-300 hidden md:block"></div>
          
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg inline-block">
                    <div className="text-2xl text-orange-600 mb-2">{milestone.year}</div>
                    <h3 className="text-xl text-blue-900 mb-2">{milestone.event}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
                <div className="hidden md:block w-4 h-4 bg-sky-600 rounded-full border-4 border-white shadow-lg relative z-10"></div>
                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FacultySection() {
  const faculty = [
    {
      name: "Dr. Rajesh Kumar",
      subject: "Physics",
      experience: "15+ Years",
      qualification: "Ph.D. in Physics, IIT Bombay",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB0ZWFjaGVyJTIwdGVhY2hpbmclMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Prof. Sneha Deshmukh",
      subject: "Chemistry",
      experience: "12+ Years",
      qualification: "M.Sc. Chemistry, University of Pune",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mr. Anil Patil",
      subject: "Mathematics",
      experience: "18+ Years",
      qualification: "M.Sc. Mathematics, IIT Delhi",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Dr. Priya Joshi",
      subject: "Biology",
      experience: "10+ Years",
      qualification: "Ph.D. in Biological Sciences",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mr. Vikram Singh",
      subject: "English",
      experience: "14+ Years",
      qualification: "M.A. English Literature",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Ms. Kavita Sharma",
      subject: "Computer Science",
      experience: "8+ Years",
      qualification: "M.Tech. Computer Science",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Our Expert Faculty</h2>
          <p className="text-lg text-gray-600">Meet the dedicated educators behind our success</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((teacher, index) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl text-blue-900 mb-1">{teacher.name}</h3>
                <p className="text-sky-600 mb-2">{teacher.subject}</p>
                <p className="text-sm text-gray-600 mb-1">{teacher.qualification}</p>
                <p className="text-sm text-orange-600">{teacher.experience} Experience</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
