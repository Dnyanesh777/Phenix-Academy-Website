import { motion } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  return (
    <div>
      <PageHeader />
      <FAQSection />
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
            <span className="text-orange-300 text-sm">❓ Got Questions?</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-200">
            Find answers to common questions about our programs
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: "What courses does Phenix Academy offer?",
      answer: "We offer comprehensive coaching for 10th Boards, 11th Science, 12th Science, JEE (Mains & Advanced), NEET, and MHT-CET. Each program is designed with expert faculty and proven teaching methods to ensure student success.",
    },
    {
      question: "What is the batch size at Phenix Academy?",
      answer: "We maintain small batch sizes of 25-30 students to ensure personalized attention for each student. This allows our teachers to understand individual learning needs and provide focused guidance.",
    },
    {
      question: "Do you provide study material?",
      answer: "Yes, we provide comprehensive study material covering the entire syllabus, including topic-wise notes, practice problems, previous year question papers, and test series. All materials are regularly updated to match current exam patterns.",
    },
    {
      question: "What are the class timings?",
      answer: "We offer flexible timing options to accommodate students from different schools. Morning batches (7 AM - 9 AM), evening batches (4 PM - 8 PM), and weekend batches are available. Specific timings can be discussed during admission.",
    },
    {
      question: "How do you track student progress?",
      answer: "We conduct regular assessments including weekly tests, monthly exams, and full-length mock tests. Detailed performance reports are shared with students and parents, along with personalized feedback and improvement strategies.",
    },
    {
      question: "Is there any doubt clearing facility?",
      answer: "Yes, we have dedicated doubt clearing sessions after regular classes. Students can also schedule one-on-one sessions with teachers for personalized guidance on difficult topics.",
    },
    {
      question: "What is the admission process?",
      answer: "The admission process includes filling out an application form, appearing for an aptitude test (for competitive exam batches), and a counseling session with our academic team. You can visit our center or contact us for more details.",
    },
    {
      question: "Do you offer scholarships?",
      answer: "Yes, we offer merit-based scholarships to deserving students based on their performance in our entrance test and previous academic records. Early bird discounts are also available for timely admissions.",
    },
    {
      question: "What is your fee structure?",
      answer: "Our fee structure varies based on the course and duration. We offer competitive pricing with flexible payment options. Please contact our admission office for detailed fee information and available payment plans.",
    },
    {
      question: "Can parents track their child's attendance?",
      answer: "Yes, we provide regular updates on attendance through SMS and our parent communication system. Monthly progress reports also include attendance details along with academic performance.",
    },
    {
      question: "What is your success rate?",
      answer: "Phenix Academy has consistently maintained a 98% success rate over the past 15 years. In 2025 alone, we had 500+ selections in top institutions including IITs, AIIMS, and premier engineering and medical colleges.",
    },
    {
      question: "Do you provide online classes?",
      answer: "We primarily focus on offline classroom teaching for better interaction and learning. However, recorded lectures and online resources are available for revision and students who miss classes.",
    },
    {
      question: "What makes Phenix Academy different from other coaching institutes?",
      answer: "Our unique combination of experienced faculty, small batch sizes, comprehensive study material, modern infrastructure, regular assessments, and personalized mentorship sets us apart. Our proven track record of 15+ years speaks for itself.",
    },
    {
      question: "How do I contact Phenix Academy?",
      answer: "You can reach us at +91 98765 43210, email us at info@phenixacademy.com, or visit our center at 123 MG Road, Shivajinagar, Pune - 411005. You can also fill out the inquiry form on our website.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group">
                    <span className="text-lg text-blue-900 pr-8">{faq.question}</span>
                    <ChevronDown className="h-5 w-5 text-sky-600 transition-transform duration-300 group-data-[state=open]:rotate-180 flex-shrink-0" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-gradient-to-br from-blue-900 to-sky-800 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl mb-3">Still have questions?</h3>
          <p className="text-gray-200 mb-6">
            Our team is here to help you with any queries you may have
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
