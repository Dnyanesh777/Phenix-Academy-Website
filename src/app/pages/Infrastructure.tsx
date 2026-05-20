import { Monitor, BookOpen, Wifi, Video, Wind, Users } from "lucide-react";
import { motion } from "motion/react";

export function Infrastructure() {
  return (
    <div>
      <PageHeader />
      <FacilitiesGrid />
      <VirtualTour />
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
            <span className="text-orange-300 text-sm">🏢 World-Class Facilities</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Infrastructure</h1>
          <p className="text-xl text-gray-200">
            Modern facilities designed for optimal learning
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FacilitiesGrid() {
  const facilities = [
    {
      title: "Smart Classrooms",
      description: "Air-conditioned classrooms equipped with digital boards, projectors, and advanced audio systems for interactive learning.",
      icon: Monitor,
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjBzbWFydCUyMGJvYXJkfGVufDF8fHx8MTc3OTE4NTk1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["Digital Boards", "AC Environment", "Ergonomic Seating", "Proper Lighting"],
    },
    {
      title: "Library",
      description: "Extensive collection of reference books, competitive exam materials, and quiet study spaces for focused preparation.",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWJyYXJ5JTIwYm9va3MlMjBzdHVkZW50c3xlbnwxfHx8fDE3NzkxODU5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["10,000+ Books", "Reference Materials", "Reading Rooms", "Digital Resources"],
    },
    {
      title: "Computer Lab",
      description: "State-of-the-art computer lab with high-speed internet for online tests, research, and digital learning resources.",
      icon: Wifi,
      image: "https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGxhYiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc5MTg1OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["50+ Workstations", "High-Speed Internet", "Updated Software", "Online Test Portal"],
    },
    {
      title: "CCTV Surveillance",
      description: "24/7 CCTV monitoring across campus ensuring a safe and secure environment for students and staff.",
      icon: Video,
      image: "https://images.unsplash.com/photo-1621192754911-ffe0d95929dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMG1vZGVybiUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzkxODU5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["24/7 Monitoring", "Campus Security", "Safe Environment", "Parent Assurance"],
    },
    {
      title: "Study Hall",
      description: "Dedicated self-study areas with comfortable seating, proper lighting, and a quiet atmosphere for focused learning.",
      icon: Users,
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyb3VwJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NzkxODU5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["Quiet Environment", "Individual Desks", "Extended Hours", "Group Study Areas"],
    },
    {
      title: "AC Environment",
      description: "All classrooms and study areas are air-conditioned to provide a comfortable learning environment throughout the year.",
      icon: Wind,
      image: "https://images.unsplash.com/photo-1573894999291-f440466112cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc3OTE4NTk1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["Temperature Controlled", "Clean Air", "Comfortable Learning", "Year-Round Comfort"],
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              </div>

              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <facility.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-3xl text-blue-900 mb-4">{facility.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{facility.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  {facility.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VirtualTour() {
  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Why Our Infrastructure Matters</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We believe that a conducive learning environment is crucial for academic success. Our modern facilities are designed to provide students with the best possible atmosphere for focused study and growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Comfortable Learning",
              description: "AC classrooms and ergonomic seating ensure students can focus on learning without distractions.",
            },
            {
              title: "Modern Technology",
              description: "Digital boards and computer labs provide access to the latest educational tools and resources.",
            },
            {
              title: "Safe Environment",
              description: "24/7 CCTV surveillance and security measures ensure peace of mind for parents and students.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <h3 className="text-xl text-blue-900 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
