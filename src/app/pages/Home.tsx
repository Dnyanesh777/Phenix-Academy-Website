import { Link } from "react-router";
import { ArrowRight, Award, Users, BookOpen, TrendingUp, Star, CheckCircle2, Play } from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export function Home() {
  return (
    <div>
      <HeroSection />
      <AdmissionsOpen />
      <StatsSection />
      <ToppersHighlight />
      <WhyChooseUs />
      <CoursesPreview />
      <FacultyPreview />
      <TestimonialsSection />
      <InquiryForm />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#222831] via-[#393E46] to-[#222831] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNEgzNHYtNGg0djRoLTJ6bTAgMEgzNHY0aDR2LTRoLTJ6bS0yIDBoLTR2NGg0di00em0wIDBoLTR2LTRoNHY0em0wLTZoLTR2NGg0di00em0yIDBIMzR2NGg0di00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-[#00ADB5]/15 backdrop-blur-sm border border-[#00ADB5]/30 px-4 py-2 rounded-full mb-6">
              <span className="text-[#00ADB5] text-sm">🎓 Admissions Open for 2026-27</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
              Shape Your Future,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ADB5] to-[#393E46]">
                Achieve Excellence
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed">
              Join saswad's most trusted coaching institute for 10th, 11th, 12th, JEE, NEET & CET preparation. Expert faculty, proven results, and a student-first approach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#00ADB5] to-[#393E46] text-white px-8 py-4 rounded-xl hover:from-[#178F96] hover:to-[#222831] transition-all shadow-xl hover:shadow-2xl"
              >
                Apply Now
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Explore Courses
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="w-[500px] relative rounded-2xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm p-8 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Phenix Academy logo"
                className="w-full h-full max-w-sm max-h-sm object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00ADB5]/40 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute -top-0 -right-1 bg-white rounded-2xl p-1 shadow-xl">
              <div className="flex p-2 items-center gap-2">
                <div className="w-8 h-8 bg-green-200 rounded-xl flex items-center justify-center">
                  <Award className="h-4 w-4 text-green-700" />
                </div>
                <div>
                  <p className="text-sm text-[#EEEEEE]">500+</p>
                  <p className="text-xs text-[#CCCCCC]">Selections in 2025</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AdmissionsOpen() {
  return (
    <section className="bg-gradient-to-r from-[#393E46] to-[#222831] text-white py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <p className="text-lg">🎉 Admissions Open for 2026-27 Batch | Early Bird Discount Available!</p>
          </div>
          <Link
            to="/contact"
            className="bg-[#EEEEEE] text-[#222831] px-6 py-2 rounded-lg hover:bg-[#D9D9D9] transition-colors whitespace-nowrap"
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { number: "15+", label: "Years of Excellence", icon: Award },
    { number: "5000+", label: "Students Mentored", icon: Users },
    { number: "500+", label: "Top Selections (2025)", icon: TrendingUp },
    { number: "98%", label: "Success Rate", icon: Star },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#EEEEEE] to-[#D9D9D9] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-[#00ADB5]" />
              </div>
              <Counter target={parseInt(stat.number)} suffix={stat.number.replace(/[0-9]/g, '')} />
              <p className="text-gray-600 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return <p className="text-3xl text-[#00ADB5]">{count}{suffix}</p>;
}

function ToppersHighlight() {
  const toppers = [
    {
      name: "Priya Sharma",
      exam: "JEE Advanced 2025",
      rank: "AIR 47",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Rahul Deshmukh",
      exam: "NEET 2025",
      rank: "AIR 124",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Anjali Patil",
      exam: "MHT-CET 2025",
      rank: "State Rank 15",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Siddharth Kulkarni",
      exam: "12th Boards",
      rank: "99.2%",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-[#EEEEEE] to-[#D9D9D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-[#222831] mb-4">Our Proud Toppers</h2>
          <p className="text-lg text-gray-600">Celebrating excellence, one student at a time</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {toppers.map((topper, index) => (
            <motion.div
              key={topper.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={topper.image}
                  alt={topper.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs">
                  ⭐ Topper
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl text-[#222831] mb-2">{topper.name}</h3>
                <p className="text-[#00ADB5] mb-1">{topper.exam}</p>
                <p className="text-2xl text-[#00797A]">{topper.rank}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/results"
            className="inline-flex items-center gap-2 text-[#00ADB5] hover:text-[#00797A] transition-colors"
          >
            View All Results
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    {
      icon: Users,
      title: "Expert Faculty",
      description: "Highly qualified teachers with years of experience in competitive exam preparation",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Study Material",
      description: "Well-researched, updated content aligned with latest exam patterns",
    },
    {
      icon: TrendingUp,
      title: "Proven Track Record",
      description: "500+ selections in top institutions with consistent 98% success rate",
    },
    {
      icon: Award,
      title: "Regular Assessments",
      description: "Weekly tests, mock exams, and personalized performance analysis",
    },
    {
      icon: CheckCircle2,
      title: "Small Batch Size",
      description: "Limited students per batch ensuring individual attention",
    },
    {
      icon: Star,
      title: "Modern Infrastructure",
      description: "AC classrooms, digital boards, library, and computer labs",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-[#222831] mb-4">Why Choose Phenix Academy?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We combine experienced faculty, proven teaching methods, and modern infrastructure to ensure your success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#EEEEEE] to-[#D9D9D9] rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00ADB5] to-[#393E46] rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl text-[#222831] mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoursesPreview() {
  const courses = [
    {
      title: "10th Boards",
      subjects: "All Subjects",
      duration: "1 Year",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjBzbWFydCUyMGJvYXJkfGVufDF8fHx8MTc3OTE4NTk1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "11th & 12th Science",
      subjects: "PCM / PCB",
      duration: "2 Years",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB0ZWFjaGVyJTIwdGVhY2hpbmclMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "JEE Preparation",
      subjects: "Physics, Chemistry, Maths",
      duration: "1-2 Years",
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyb3VwJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NzkxODU5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "NEET Preparation",
      subjects: "Physics, Chemistry, Biology",
      duration: "1-2 Years",
      image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWJyYXJ5JTIwYm9va3MlMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-[#EEEEEE] to-[#D9D9D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-[#222831] mb-4">Our Programs</h2>
          <p className="text-lg text-gray-600">Comprehensive coaching for all major exams</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl text-[#222831] mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{course.subjects}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[#00ADB5] text-sm">Duration: {course.duration}</span>
                </div>
                <Link
                  to="/courses"
                  className="block text-center bg-gradient-to-r from-[#00ADB5] to-[#393E46] text-white py-2 rounded-lg hover:from-[#178F96] hover:to-[#222831] transition-all"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00ADB5] to-[#393E46] text-white px-8 py-3 rounded-xl hover:from-[#178F96] hover:to-[#222831] transition-all shadow-lg"
          >
            View All Courses
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FacultyPreview() {
  const faculty = [
    {
      name: "Dr. Rajesh Kumar",
      subject: "Physics",
      experience: "15+ Years",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB0ZWFjaGVyJTIwdGVhY2hpbmclMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Prof. Sneha Deshmukh",
      subject: "Chemistry",
      experience: "12+ Years",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mr. Anil Patil",
      subject: "Mathematics",
      experience: "18+ Years",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-[#222831] mb-4">Meet Our Expert Faculty</h2>
          <p className="text-lg text-gray-600">Experienced educators dedicated to your success</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((teacher, index) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#EEEEEE] to-[#D9D9D9] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl text-[#222831] mb-1">{teacher.name}</h3>
                <p className="text-[#00ADB5] mb-2">{teacher.subject}</p>
                <p className="text-sm text-gray-600">{teacher.experience} Experience</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-[#00ADB5] hover:text-[#00797A] transition-colors"
          >
            Meet All Faculty Members
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "JEE Advanced AIR 47",
      content: "Phenix Academy transformed my preparation journey. The teachers are incredibly supportive and the study material is excellent.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Rahul's Father",
      role: "Parent",
      content: "The best decision we made was enrolling our son at Phenix Academy. The results speak for themselves - NEET AIR 124!",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Anjali Patil",
      role: "MHT-CET State Rank 15",
      content: "The regular tests and doubt-clearing sessions helped me identify my weak areas and improve consistently. Highly recommended!",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-[#EEEEEE] to-[#D9D9D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-[#222831] mb-4">What Our Students Say</h2>
          <p className="text-lg text-gray-600">Success stories from our student community</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg text-[#222831]">{testimonial.name}</h4>
                  <p className="text-sm text-[#00ADB5]">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-2 text-[#00ADB5] hover:text-[#00797A] transition-colors"
          >
            Read More Testimonials
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function InquiryForm() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#222831] to-[#393E46] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0NEgzNHYtNGg0djRoLTJ6bTAgMEgzNHY0aDR2LTRoLTJ6bS0yIDBoLTR2NGg0di00em0wIDBoLTR2LTRoNHY0em0wLTZoLTR2NGg0di00em0yIDBIMzR2NGg0di00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
          
          <div className="relative">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl mb-4">Ready to Start Your Journey?</h2>
              <p className="text-lg text-gray-200">Fill in your details and we'll get back to you within 24 hours</p>
            </div>

            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-white/40"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-white/40"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-white/40"
                />
                <select className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white focus:outline-none focus:border-white/40">
                  <option value="" className="text-gray-900">Select Course</option>
                  <option value="10th" className="text-gray-900">10th Boards</option>
                  <option value="11th" className="text-gray-900">11th Science</option>
                  <option value="12th" className="text-gray-900">12th Science</option>
                  <option value="jee" className="text-gray-900">JEE</option>
                  <option value="neet" className="text-gray-900">NEET</option>
                  <option value="cet" className="text-gray-900">CET</option>
                </select>
              </div>
              <textarea
                placeholder="Your Message (Optional)"
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-white/40"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#00ADB5] to-[#393E46] text-white px-8 py-4 rounded-xl hover:from-[#178F96] hover:to-[#222831] transition-all shadow-xl hover:shadow-2xl"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
