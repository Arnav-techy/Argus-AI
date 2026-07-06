import { motion } from "framer-motion";
import { Upload, Cpu, FileCheck, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Your Code",
    description: "Paste code snippets, upload files, or connect your repository for comprehensive analysis.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analysis",
    description: "Our advanced AI engine scans for vulnerabilities, misconfigurations, and security anti-patterns.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Get Detailed Report",
    description: "Receive severity ratings, CVSS scores, and prioritized vulnerability findings.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Apply Fixes",
    description: "Implement AI-suggested remediation with one-click patches and best practice guidance.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 relative bg-void-canvas">
      <div className="container mx-auto px-4 max-w-[1200px] flex flex-col gap-[120px]">
        {/* Stamped Heading */}
        <div className="w-full border-b border-almost-white/10 pb-8">
          <h2 className="text-stamp">
            HOW IT WORKS
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-[20px] left-[10%] right-[10%] h-[1px] bg-almost-white/20 z-0" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center lg:items-start"
            >
              {/* Circular Node Marker */}
              <div className="w-[10px] h-[10px] rounded-full bg-signal-violet mb-8 hidden lg:block ml-8" />
              
              <div className="bg-[#423738]/30 rounded-cards p-[40px] w-full flex flex-col items-start text-left h-full">
                <div className="text-[64px] font-sans font-light text-almost-white/10 leading-none mb-4">
                  {step.step}
                </div>
                
                <h3 className="text-[20px] font-sans text-almost-white font-medium mb-3">
                  {step.title}
                </h3>
                
                <p className="text-[16px] font-sans text-almost-white/70 leading-[1.5]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
