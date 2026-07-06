import { motion } from "framer-motion";
import { 
  Shield, 
  Zap, 
  Eye, 
  Lock, 
  FileCode, 
  BarChart3 
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "AI-Powered Detection",
    description: "Advanced machine learning models identify vulnerabilities that traditional scanners miss.",
  },
  {
    icon: Zap,
    title: "Instant Analysis",
    description: "Get comprehensive security reports in under 2 seconds with real-time threat assessment.",
  },
  {
    icon: Eye,
    title: "Deep Code Inspection",
    description: "Line-by-line analysis of your codebase to find hidden security flaws and anti-patterns.",
  },
  {
    icon: Lock,
    title: "CVSS Scoring",
    description: "Industry-standard vulnerability scoring with severity levels from Critical to Low.",
  },
  {
    icon: FileCode,
    title: "Auto-Fix Suggestions",
    description: "One-click remediation with AI-generated code patches and best practice recommendations.",
  },
  {
    icon: BarChart3,
    title: "Security Metrics",
    description: "Track your security posture over time with detailed analytics and trend reports.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative bg-void-canvas">
      <div className="container mx-auto px-4 max-w-[1200px] flex flex-col gap-[120px]">
        {/* Stamped Heading */}
        <div className="w-full border-b border-almost-white/10 pb-8">
          <h2 className="text-stamp">
            AI DETECTION
          </h2>
        </div>

        {/* Feature Rows */}
        <div className="flex flex-col gap-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col md:flex-row md:items-start justify-between border-b border-almost-white/10 pb-16 last:border-b-0"
            >
              {/* Left Side: Title and Action */}
              <div className="flex flex-col gap-4 md:w-1/3 mb-6 md:mb-0">
                <div className="flex items-center gap-3">
                  <feature.icon className="h-6 w-6 text-almost-white/50" />
                  <h3 className="font-sans text-[24px] text-almost-white font-normal tracking-[-0.01em]">
                    {feature.title}
                  </h3>
                </div>
                <a href="#" className="font-sans text-[20px] text-signal-violet hover:underline flex items-center">
                  Learn More &rarr;
                </a>
              </div>
              
              {/* Right Side: Description */}
              <div className="md:w-1/2">
                <p className="font-sans text-[18px] text-almost-white/80 font-normal leading-[1.6]">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
