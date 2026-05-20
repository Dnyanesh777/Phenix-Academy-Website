import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";

export function Testimonials() {
  return (
    <div>
      <PageHeader />
      <StudentTestimonials />
      <ParentTestimonials />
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
            <span className="text-orange-300 text-sm">💬 Hear From Our Community</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Testimonials</h1>
          <p className="text-xl text-gray-200">
            Stories from students and parents who trust us
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function StudentTestimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      achievement: "JEE Advanced AIR 47",
      content: "Phenix Academy transformed my preparation journey completely. The teachers are incredibly supportive and always available for doubt clearing. The study material is excellent and covers every topic in depth. I couldn't have achieved this rank without their guidance.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Rahul Deshmukh",
      achievement: "NEET AIR 124",
      content: "The regular mock tests and performance analysis helped me identify my weak areas and improve consistently. The faculty's approach to teaching Biology and Chemistry is exceptional. The personalized attention in small batches made all the difference.",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Anjali Patil",
      achievement: "MHT-CET State Rank 15",
      content: "The CET-specific preparation strategy and state-level test series were incredibly helpful. The teachers explained even the most difficult concepts in simple terms. The positive learning environment and competitive atmosphere motivated me to work harder every day.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Siddharth Kulkarni",
      achievement: "12th Boards - 99.2%",
      content: "I joined Phenix Academy for my 12th boards preparation and it was the best decision. The organized teaching methodology, regular revision sessions, and board-specific preparation helped me score exceptionally well. Thank you to all the teachers!",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Neha Jadhav",
      achievement: "JEE Mains 99.6 Percentile",
      content: "The faculty at Phenix Academy are not just teachers but mentors who genuinely care about student success. The problem-solving techniques and shortcut methods taught here saved me valuable time in the exam. Highly recommended!",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Arjun Mehta",
      achievement: "NEET AIR 287",
      content: "From day one, I felt welcomed and supported at Phenix Academy. The competitive environment pushed me to excel, while the collaborative atmosphere helped me learn from my peers. The regular feedback from teachers kept me on track throughout my preparation.",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Student Testimonials</h2>
          <p className="text-lg text-gray-600">Success stories from our achievers</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <Quote className="h-10 w-10 text-sky-300 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg text-blue-900">{testimonial.name}</h4>
                  <p className="text-sm text-sky-600">{testimonial.achievement}</p>
                </div>
              </div>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParentTestimonials() {
  const testimonials = [
    {
      name: "Mr. Sharma",
      relation: "Father of Priya Sharma (JEE AIR 47)",
      content: "As a parent, I was initially concerned about the competitive exam pressure on my daughter. But Phenix Academy's holistic approach, regular parent-teacher meetings, and transparent progress tracking gave us complete peace of mind. We're grateful for the excellent results.",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mrs. Deshmukh",
      relation: "Mother of Rahul Deshmukh (NEET AIR 124)",
      content: "The best decision we made was enrolling our son at Phenix Academy. The faculty's dedication and the structured approach to NEET preparation was impressive. They not only focused on academics but also helped build his confidence and exam temperament.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mr. Patil",
      relation: "Father of Anjali Patil (CET Rank 15)",
      content: "Phenix Academy's infrastructure and teaching methodology are top-notch. The regular communication from teachers, monthly performance reports, and the safe learning environment made it an ideal choice for our daughter's education. Highly recommended to all parents.",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWQ7ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mrs. Kulkarni",
      relation: "Mother of Siddharth Kulkarni (99.2%)",
      content: "The personalized attention and care that teachers at Phenix Academy provide is remarkable. They understand each student's strengths and weaknesses and guide accordingly. The positive results in board exams are a testament to their excellent teaching.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mr. Jadhav",
      relation: "Father of Neha Jadhav (JEE 99.6%ile)",
      content: "What sets Phenix Academy apart is their commitment to student success. The faculty goes beyond just teaching - they mentor, motivate, and guide students at every step. We're extremely satisfied with the overall experience and the outstanding results.",
      image: "https://images.unsplash.com/photo-1637589316488-6d4c41b335cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYWxlJTIwc3R1ZGVudCUyMGZvY3VzZWR8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Mrs. Mehta",
      relation: "Mother of Arjun Mehta (NEET AIR 287)",
      content: "As working parents, we needed an institute we could trust completely. Phenix Academy exceeded our expectations with their professional approach, safety measures, and excellent academic results. Our son's NEET success is a result of their dedicated guidance.",
      image: "https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmZW1hbGUlMjBzdHVkZW50JTIwaGFwcHl8ZW58MXx8fHwxNzc5MTg1OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-blue-900 mb-4">Parent Testimonials</h2>
          <p className="text-lg text-gray-600">Trusted by families across Pune</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <Quote className="h-10 w-10 text-orange-300 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg text-blue-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.relation}</p>
                </div>
              </div>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
