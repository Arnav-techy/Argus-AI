import { motion } from "framer-motion";
import { Shield, Scan, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-[200px] pb-20 overflow-hidden bg-void-canvas">
      <div className="container mx-auto px-4 max-w-[1200px] relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content (55%) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left flex flex-col gap-4"
          >
            <h1 className="flex flex-col">
              <span className="font-serif italic text-almost-white text-[88px] lg:text-[146px] leading-[1] tracking-[-0.03em]">
                Your new
              </span>
              <span className="font-sans font-normal text-almost-white text-[48px] lg:text-[64px] leading-[1.2] tracking-[-0.04em]">
                Security Copilot
              </span>
              <span className="font-serif italic text-almost-white text-[64px] lg:text-[110px] leading-[1] tracking-[-0.03em]">
                with AI detection
              </span>
            </h1>

            <p className="text-[20px] font-light text-almost-white/80 max-w-lg mt-4 font-sans leading-[1.6]">
              Detect vulnerabilities, analyze threats, and get instant remediation recommendations powered by advanced AI.
            </p>
          </motion.div>

          {/* Right Content (45%) - Boarding Pass Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#edc3c40d] border border-almost-white/20 rounded-cards p-[40px] flex flex-col gap-8">
              {/* Header */}
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-almost-white" />
                <span className="font-sans text-[12px] uppercase tracking-[0.07em] text-almost-white">
                  Boarding Pass
                </span>
              </div>

              {/* Origin / Destination */}
              <div className="flex flex-col gap-2 border-b border-almost-white/10 pb-6">
                <div className="font-sans text-[14px] text-almost-white/70">
                  ORIGIN LEGACY &rarr; DESTINATION SECURE
                </div>
                <h3 className="font-sans text-[32px] text-almost-white leading-[1.2] tracking-[-0.01em]">
                  Deploys on codebase in minutes
                </h3>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-4">
                <Button variant="ghostPill" className="w-full justify-start">
                  <Scan className="h-5 w-5 mr-2" />
                  Try now with GitHub
                </Button>
                <Button variant="ghostPill" className="w-full justify-start">
                  <Scan className="h-5 w-5 mr-2" />
                  Try now with GitLab
                </Button>
              </div>

              {/* Fake Barcode */}
              <div className="mt-4 flex gap-1 h-12 opacity-50">
                {[...Array(30)].map((_, i) => (
                  <div key={i} className="bg-almost-white h-full" style={{ width: `${Math.max(1, Math.random() * 4)}px` }} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
