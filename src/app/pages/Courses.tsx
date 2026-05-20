import { BookOpen, Clock, CheckCircle2, Users, Award, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

export function Courses() {
  return (
    <div>
      <PageHeader />
      <CoursesGrid />
      <WhyOurCourses />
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
            <span className="text-orange-300 text-sm">📚 Comprehensive Programs</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Our Courses</h1>
          <p className="text-xl text-gray-200">
            Expert coaching programs designed for your success
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CoursesGrid() {
  const courses = [
    {
      title: "10th Boards",
      subjects: ["Mathematics", "Science", "English", "Social Studies"],
      duration: "1 Year Program",
      features: [
        "Complete syllabus coverage",
        "Weekly tests & assessments",
        "Doubt clearing sessions",
        "Board exam preparation",
      ],
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjBzbWFydCUyMGJvYXJkfGVufDF8fHx8MTc3OTE4NTk1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-blue-500 to-sky-600",
    },
    {
      title: "11th Science",
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
      duration: "1 Year Program",
      features: [
        "PCM / PCB streams available",
        "Foundation for competitive exams",
        "Regular practice sessions",
        "Conceptual clarity focus",
      ],
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB0ZWFjaGVyJTIwdGVhY2hpbmclMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "12th Science",
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
      duration: "1 Year Program",
      features: [
        "Board + competitive exam prep",
        "Previous year papers",
        "Mock tests & analysis",
        "Revision & practice",
      ],
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyb3VwJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NzkxODU5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "JEE Preparation",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      duration: "1-2 Year Program",
      features: [
        "JEE Mains & Advanced focused",
        "Topic-wise mastery",
        "Problem-solving techniques",
        "All India test series",
      ],
      image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWJyYXJ5JTIwYm9va3MlMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-orange-500 to-red-600",
    },
    {
      title: "NEET Preparation",
      subjects: ["Physics", "Chemistry", "Biology"],
      duration: "1-2 Year Program",
      features: [
        "Complete NEET syllabus",
        "NCERT focused approach",
        "Medical entrance expertise",
        "Regular mock tests",
      ],
      image: "https://images.unsplash.com/photo-1524069290683-0457abfe42c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBzdHVkZW50cyUyMGNlbGVicmF0aW5nJTIwc3VjY2Vzc3xlbnwxfHx8fDE3NzkxODU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-teal-500 to-cyan-600",
    },
    {
      title: "MHT-CET Preparation",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      duration: "1 Year Program",
      features: [
        "Maharashtra state syllabus",
        "CET pattern practice",
        "Speed & accuracy training",
        "State-level test series",
      ],
      image: "https://images.unsplash.com/photo-1573894999291-f440466112cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc3OTE4NTk1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-indigo-500 to-purple-600",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-80`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl text-white text-center px-4">{course.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <Clock className="h-4 w-4 text-sky-600" />
                  <span className="text-sm">{course.duration}</span>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm text-gray-500 mb-2">Subjects Covered:</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="text-xs bg-sky-50 text-sky-700 px-3 py-1 rounded-full"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm text-gray-500 mb-3">Course Features:</h4>
                  <ul className="space-y-2">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className={`block text-center bg-gradient-to-r ${course.color} text-white py-3 rounded-xl hover:shadow-lg transition-all`}
                >
                  Enroll Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyOurCourses() {
  const features = [
    {
      icon: Users,
      title: "Small Batch Size",
      description: "Maximum 25-30 students per batch for personalized attention",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Study Material",
      description: "Updated content with practice problems and previous year questions",
    },
    {
      icon: Award,
      title: "Experienced Faculty",
      description: "Expert teachers with proven track record in their subjects",
    },
    {
      icon: TrendingUp,
      title: "Regular Assessments",
      description: "Weekly tests, monthly exams, and detailed performance analysis",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Why Choose Our Courses?</h2>
          <p className="text-lg text-gray-600">Everything you need for exam success</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg text-blue-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
