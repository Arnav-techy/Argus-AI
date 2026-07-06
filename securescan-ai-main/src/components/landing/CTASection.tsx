import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";

const CTASection = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-void-canvas">
      <div className="container mx-auto px-4 max-w-[1200px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-signal-violet/5 border border-almost-white/20 rounded-cards p-[60px] md:p-[100px] flex flex-col items-center gap-8 shadow-[0_0_80px_rgba(175,80,255,0.1)_inset]">
            <h2 className="text-[48px] md:text-[64px] font-serif italic text-almost-white leading-[1.1] tracking-[-0.02em]">
              Start securing your code today
            </h2>

            <p className="text-[20px] font-sans text-almost-white/80 font-light max-w-xl mx-auto">
              Join thousands of developers who trust AI Security Copilot to protect 
              their applications from vulnerabilities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4 w-full sm:w-auto">
              <Button variant="ghostPill" className="w-full sm:w-auto text-[16px]">
                Get Started Free
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button variant="compactOutline" className="w-full sm:w-auto h-auto py-[20px] px-[32px] text-[16px] rounded-pills">
                Contact Sales
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-12 border-t border-almost-white/10 w-full">
              <p className="text-[12px] uppercase tracking-[0.07em] font-sans text-almost-white/50 mb-8">
                Trusted by security teams at
              </p>
              <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-40">
                {["TechCorp", "SecureStack", "DevGuard", "CodeShield", "CyberDefend"].map((company) => (
                  <span key={company} className="text-[20px] font-serif italic text-almost-white">
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
