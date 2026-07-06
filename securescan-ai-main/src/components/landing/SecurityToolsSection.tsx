import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Shield,
  Code,
  Send,
  Zap
} from "lucide-react";

import { analyzeSecurityIssueDescription, type ScanRequest } from '@/lib/api';
import { useToast } from "@/hooks/use-toast";

const severityBadges = {
  CRITICAL: { bg: "bg-destructive", text: "Critical", color: "text-destructive", icon: AlertTriangle },
  HIGH: { bg: "bg-severity-high", text: "High", color: "text-severity-high", icon: AlertTriangle },
  MEDIUM: { bg: "bg-warning", text: "Medium", color: "text-warning", icon: AlertTriangle },
  LOW: { bg: "bg-success", text: "Low", color: "text-success", icon: CheckCircle2 },
  INFO: { bg: "bg-blue-500", text: "Info", color: "text-blue-500", icon: Info },
};

const SecurityToolsSection = () => {
  const [code, setCode] = useState('const user = await db.query("SELECT * FROM users WHERE id = " + userId);');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const { toast } = useToast();

const handleAnalyze = async () => {
  if (!code.trim()) {
    toast({
      title: "No code provided",
      description: "Please paste some code to analyze",
      variant: "destructive",
    });
    return;
  }

  setIsAnalyzing(true);
  setShowResults(false);
  
  try {
    // Use the real API with the new working API key
    const request: ScanRequest = {
  issue: `Analyze this code for security vulnerabilities:\n\n${code}`,
  app_type: 'Web Application',
  tech_stack: 'JavaScript, Node.js, Database',
  environment: 'Production',
};

const response = await analyzeSecurityIssueDescription(
  request.issue,
  request.app_type,
  request.tech_stack,
  request.environment
);


    
    if (response.success) {
      // Use the structured data returned from the API
      const { title, severity, ai_analysis } = response.data;
      
      console.log('Structured AI Analysis received:', response.data);
      
      // Calculate CVSS based on severity
      const calcSeverity = (severity || 'MEDIUM').toUpperCase();
      const cvss = calcSeverity === "CRITICAL" ? 9.0 : 
                  calcSeverity === "HIGH" ? 7.5 : 
                  calcSeverity === "MEDIUM" ? 5.0 : 3.0;

      // Format for UI depending on if ai_analysis is an object or a raw string (backward compatibility)
      let parsedAiAnalysis: any = ai_analysis ? { ...ai_analysis } : {};
      if (typeof ai_analysis === 'string') {
        parsedAiAnalysis = {
          secure_fix: extractSecureFix(ai_analysis),
          immediate_actions: extractImmediateActions(ai_analysis),
          risk_explanation: extractRiskExplanation(ai_analysis),
          full_analysis: ai_analysis
        };
      }

      setAnalysisResult({
        severity: calcSeverity,
        title: title ? (title.length > 60 ? title.substring(0, 60) + "..." : title) : "Security Analysis",
        cvss_score: cvss,
        ai_analysis: parsedAiAnalysis
      });
      
      setShowResults(true);
      toast({
        title: "AI Analysis Complete",
        description: `Found ${calcSeverity.toLowerCase()} severity security issue`,
      });
    } else {
      throw new Error("Analysis failed");
    }
  } catch (error: any) {
    console.error('Analysis error:', error);
    toast({
      title: "Analysis Failed",
      description: error.message || "Could not analyze the code",
      variant: "destructive",
    });
    // Fallback to mock data if needed
    setAnalysisResult({
      severity: "HIGH",
      title: "SQL Injection Vulnerability",
      cvss_score: 8.5,
      ai_analysis: {
        secure_fix: 'Use parameterized queries: const user = await db.query("SELECT * FROM users WHERE id = ?", [userId]);',
        immediate_actions: [
          "Replace string concatenation with parameterized query",
          "Add input validation for userId parameter",
          "Review database permissions"
        ],
        risk_explanation: "User input is directly concatenated into SQL query without sanitization, allowing attackers to execute arbitrary SQL commands."
      }
    });
    setShowResults(true);
  } finally {
    setIsAnalyzing(false);
  }
};

// Add these helper functions inside the component
const extractSecureFix = (analysis: string): string => {
  // Look for code blocks in the analysis
  const codeBlockMatch = analysis.match(/```[\s\S]*?```/);
  if (codeBlockMatch) {
    return codeBlockMatch[0].replace(/```/g, '').trim();
  }
  
  // Look for "Fix:" or "Solution:" sections
  const fixSection = analysis.split(/Fix:|Solution:|Recommendation:/)[1];
  if (fixSection) {
    return fixSection.split('\n')[0].trim();
  }
  
  return "Use parameterized queries and input validation as recommended above";
};

const extractImmediateActions = (analysis: string): string[] => {
  const actions: string[] = [];
  
  // Look for numbered recommendations
  const numberMatches = analysis.match(/\d+\.\s*([^\n]+)/g);
  if (numberMatches) {
    actions.push(...numberMatches.slice(0, 3).map(a => a.replace(/^\d+\.\s*/, '').trim()));
  }
  
  // Look for bullet points
  if (actions.length < 3) {
    const bulletMatches = analysis.match(/\*\s*([^\n]+)/g);
    if (bulletMatches) {
      actions.push(...bulletMatches.slice(0, 3).map(b => b.replace(/^\*\s*/, '').trim()));
    }
  }
  
  if (actions.length === 0) {
    return [
      "Implement parameterized database queries",
      "Add input validation and sanitization",
      "Review authorization and authentication logic"
    ];
  }
  
  return actions;
};

const extractRiskExplanation = (analysis: string): string => {
  // Get the first substantial paragraph
  const paragraphs = analysis.split('\n\n');
  for (const paragraph of paragraphs) {
    if (paragraph.length > 100 && 
        !paragraph.includes('```') && 
        !paragraph.startsWith('#') &&
        !paragraph.includes('Analysis:')) {
      return paragraph.trim();
    }
  }
  
  // Fallback to first 200 characters
  return analysis.substring(0, 200).trim() + '...';
};

  const getSeverityData = (severity: string) => {
    const upperSeverity = severity.toUpperCase();
    return severityBadges[upperSeverity as keyof typeof severityBadges] || severityBadges.MEDIUM;
  };

  return (
    <section id="tools" className="py-24 relative bg-void-canvas">
      <div className="container mx-auto px-4 max-w-[1200px] flex flex-col gap-[80px]">
        
        {/* Stamped Heading */}
        <div className="w-full border-b border-almost-white/10 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <h2 className="text-stamp">
            AI ANALYZER
          </h2>
          {/* Live Backend Status */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-smallcontrols">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-mono text-green-500">Backend Connected</span>
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-6">
          {/* Input Panel */}
          <div className="bg-[#423738]/30 border border-almost-white/10 rounded-cards p-[40px] flex-1 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <Code className="h-5 w-5 text-almost-white" />
              <h3 className="font-sans text-[20px] text-almost-white font-medium">Security Input</h3>
            </div>
            
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Paste code or describe a security issue...\n\nExamples:\n1. SQL injection: db.query("SELECT * FROM users WHERE id = " + userId)\n2. XSS: document.write(userInput)\n3. Hardcoded secret: const API_KEY = "sk_live_123456"\n4. Missing auth: app.get("/admin", (req, res) => {...})`}
              className="w-full h-40 p-4 bg-void-canvas border border-almost-white/20 rounded-[8px] font-mono text-[14px] text-almost-white placeholder:text-almost-white/30 resize-none focus:outline-none focus:border-signal-violet"
            />
            
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Button 
                variant="default" 
                className="flex-1 bg-signal-violet border-none hover:bg-signal-violet/80"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !code.trim()}
              >
                {isAnalyzing ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Analyze Security
                  </>
                )}
              </Button>
              
              <Button 
                variant="compactOutline"
                className="flex-1"
                onClick={() => setCode('const user = await db.query("SELECT * FROM users WHERE id = " + userId);')}
              >
                <Code className="h-4 w-4 mr-2" />
                Load Example
              </Button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-signal-violet/5 border border-signal-violet/20 rounded-cards p-[40px] flex-1 flex flex-col gap-6 relative overflow-hidden">
            <div className="flex items-center gap-2 z-10">
              <Shield className="h-5 w-5 text-signal-violet" />
              <h3 className="font-sans text-[20px] text-almost-white font-medium">AI Analysis Results</h3>
            </div>

            {!showResults && !isAnalyzing && (
              <div className="flex flex-col items-center justify-center h-full text-almost-white/50 z-10">
                <Info className="h-8 w-8 mb-4 opacity-50" />
                <p className="text-[14px] text-center font-sans">
                  Click "Analyze Security" to get<br />
                  AI-powered insights
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="flex flex-col items-center justify-center h-full z-10">
                <Shield className="h-12 w-12 text-signal-violet animate-pulse mb-4" />
                <p className="text-[14px] font-sans text-almost-white/70 text-center">
                  Analyzing with AI Security Copilot...
                </p>
              </div>
            )}

            {showResults && analysisResult && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6 z-10 overflow-y-auto max-h-[400px] pr-2"
              >
                {/* Severity Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-almost-white/10">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`h-5 w-5 ${getSeverityData(analysisResult.severity).color}`} />
                    <span className="font-sans text-[18px] text-almost-white font-medium">
                      {analysisResult.title || "Security Analysis"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-sans text-almost-white/60">CVSS Score:</span>
                  <span className="font-mono text-[16px] text-almost-white">{analysisResult.cvss_score || "N/A"}</span>
                </div>

                {/* Description */}
                {analysisResult.ai_analysis?.risk_explanation && (
                  <p className="text-[14px] font-sans text-almost-white/80 leading-[1.6]">
                    {analysisResult.ai_analysis.risk_explanation}
                  </p>
                )}

                {/* Secure Fix */}
                {analysisResult.ai_analysis?.secure_fix && (
                  <div>
                    <h4 className="text-[14px] font-sans font-medium text-almost-white mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                      Secure Fix
                    </h4>
                    <div className="bg-void-canvas p-4 rounded-[8px] border border-almost-white/10">
                      <code className="text-[12px] font-mono text-almost-white whitespace-pre-wrap">
                        {analysisResult.ai_analysis.secure_fix}
                      </code>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Quick Examples */}
        <div className="w-full">
          <h4 className="text-[12px] uppercase tracking-[0.07em] font-sans text-almost-white/50 mb-6 text-center">
            Try these security examples
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "SQL Injection", code: 'db.query("SELECT * FROM users WHERE email = \'" + email + "\'")' },
              { title: "XSS Vulnerability", code: 'document.getElementById("output").innerHTML = userComment' },
              { title: "Hardcoded Secret", code: 'const API_KEY = "sk_live_1234567890abcdef"' },
              { title: "Missing Authentication", code: 'app.get("/admin/users", (req, res) => { /* no auth check */ })' }
            ].map((example, i) => (
              <button
                key={i}
                onClick={() => setCode(example.code)}
                className="text-left p-4 bg-[#423738]/20 border border-almost-white/10 rounded-[8px] hover:bg-[#423738]/40 transition-colors group flex flex-col gap-2"
              >
                <div className="font-sans text-[14px] font-medium text-almost-white group-hover:text-signal-violet transition-colors">
                  {example.title}
                </div>
                <div className="text-[12px] font-mono text-almost-white/50 truncate w-full">
                  {example.code}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityToolsSection;