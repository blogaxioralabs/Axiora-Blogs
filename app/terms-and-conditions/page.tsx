'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Info, 
  FileText,
  MousePointer2,
  Copyright,
  MessageSquare,
  CheckSquare,
  Megaphone,
  Link as LinkIcon,
  MailOpen,
  AlertTriangle,
  Briefcase,
  XOctagon,
  Scale,
  Edit3,
  Scissors,
  Mail, 
  MapPin, 
  Building,
  ArrowRight,
  ChevronRight,
  Globe,
  Settings,
  Shield,
  FileWarning
} from 'lucide-react';

export default function TermsAndConditions() {
  const lastUpdated = "16 November 2026";

  const sections = [
    { id: "acceptance", title: "1. Acceptance", icon: ShieldCheck },
    { id: "definitions", title: "2. Definitions", icon: FileText },
    { id: "about", title: "3. About Us", icon: Info },
    { id: "licence", title: "4. Licence", icon: MousePointer2 },
    { id: "prohibited", title: "5. Prohibited Conduct", icon: XOctagon },
    { id: "ip", title: "6. Intellectual Property", icon: Copyright },
    { id: "user-content", title: "7. User Content", icon: MessageSquare },
    { id: "newsletter", title: "8. Newsletter", icon: MailOpen },
    { id: "advertising", title: "9. Advertising", icon: Megaphone },
    { id: "third-party", title: "10. Third-Party Links", icon: LinkIcon },
    { id: "accuracy", title: "11. Content Accuracy", icon: CheckSquare },
    { id: "disclaimer", title: "12. Disclaimers", icon: FileWarning },
    { id: "liability", title: "13. Liability", icon: AlertTriangle },
    { id: "indemnification", title: "14. Indemnification", icon: Shield },
    { id: "termination", title: "15. Termination", icon: Scissors },
    { id: "copyright-complaints", title: "16. Copyright Complaints", icon: Edit3 },
    { id: "governing-law", title: "17. Governing Law", icon: Scale },
    { id: "changes", title: "18. Changes", icon: Settings },
    { id: "privacy", title: "19. Privacy", icon: ShieldCheck },
    { id: "general", title: "20. General", icon: Briefcase },
    { id: "contact", title: "21. Contact Us", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden selection:bg-primary/30">
      
      {/* Dynamic Ambient Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-primary/10 dark:bg-primary/20 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />
      <div className="fixed inset-0 bg-[url('/noise.svg')] opacity-[0.02] dark:opacity-[0.04] pointer-events-none" />

      <main className="container mx-auto px-4 py-16 md:py-24 lg:py-32 max-w-5xl relative z-10">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 dark:bg-white/5 border border-border/50 dark:border-white/10 backdrop-blur-md mb-6 md:mb-8 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground dark:text-white/80">User Agreement</span>
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4 md:mb-6 text-foreground drop-shadow-sm dark:drop-shadow-2xl">
            Terms & Conditions
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed px-2">
            The rules and guidelines for using Axiora Blogs. Please read these terms carefully before exploring our content.
          </p>
          
          <div className="mt-6 md:mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-6 md:w-8 bg-border dark:bg-white/20" />
            <span className="text-xs md:text-sm font-semibold tracking-widest uppercase text-muted-foreground dark:text-white/50">Updated {lastUpdated}</span>
            <span className="h-px w-6 md:w-8 bg-border dark:bg-white/20" />
          </div>
        </motion.div>

        {/* Quick Jump Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2.5 mb-16 md:mb-24 max-w-4xl mx-auto px-2"
        >
          {sections.map((s) => (
            <a 
              key={s.id}
              href={`#${s.id}`}
              className="px-4 py-2 md:py-2.5 rounded-full bg-transparent border border-black dark:border-white hover:bg-black/5 dark:hover:bg-white/10 text-xs md:text-sm font-bold text-black dark:text-white transition-all duration-300 backdrop-blur-sm flex items-center gap-2 group shadow-sm"
            >
              <s.icon className="w-3.5 h-3.5 text-black dark:text-white group-hover:scale-110 transition-transform shrink-0" />
              <span className="whitespace-nowrap">{s.title}</span>
            </a>
          ))}
        </motion.div>

        {/* Main Content Sections */}
        <div className="space-y-8 md:space-y-12 lg:space-y-16">

          {/* 1.0 Acceptance */}
          <SectionCard id="acceptance" title="1. Acceptance of these Terms" icon={ShieldCheck}>
            <p className="text-base md:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed mb-6">
              These Terms & Conditions ("Terms") are a legally binding agreement between you and Axiora Labs ("Axiora Labs", "we", "us" or "our") and govern your access to and use of the Site, including our articles, news pages, newsletter, comments, search, interactive tools and any other features we make available.
            </p>
            <div className="p-5 md:p-6 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10 backdrop-blur-md space-y-4">
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed">
                By accessing, browsing or otherwise using the Site, you confirm that you have read, understood and agree to these Terms and to our <a href="https://www.axiorablogs.com/privacy-policy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. If you do not agree, you must not use the Site.
              </p>
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed border-t border-border/50 dark:border-white/10 pt-4">
                If you use the Site on behalf of an organisation, you represent that you have authority to bind that organisation to these Terms, and "you" includes that organisation.
              </p>
            </div>
          </SectionCard>

          {/* 2.0 Definitions */}
          <SectionCard id="definitions" title="2. Definitions" icon={FileText}>
            <ul className="grid gap-3 pl-2 md:pl-6">
              <ListItem><strong>"Content"</strong> means all text, articles, images, graphics, video, audio, data, code, quizzes and other material made available on or through the Site.</ListItem>
              <ListItem><strong>"Our Content"</strong> means Content that we or our contributors create, license or publish.</ListItem>
              <ListItem><strong>"User Content"</strong> means Content that you or another user submit, post or transmit through the Site, including comments.</ListItem>
              <ListItem><strong>"Services"</strong> means the Site and the features, tools and content we provide through it.</ListItem>
            </ul>
          </SectionCard>

          {/* 3.0 About Us and Eligibility */}
          <SectionCard id="about" title="3. About us and eligibility" icon={Info}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-6 px-2">
              The Site is a digital STEM publication covering science, technology, engineering and mathematics, including topics such as artificial intelligence, aviation, motorsport, space, coding and emerging research. It is operated as a project of Axiora Labs from Sri Lanka.
            </p>
            <div className="p-5 md:p-6 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10 backdrop-blur-md">
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed">
                The Site is intended for a general audience and is not directed to children. You must be at least 13 years old to use the Site, and at least 16 years old where a higher minimum age applies in your country (including parts of the EEA). If you are under 18, you may use the Site only with the involvement of a parent or guardian. By using the Site, you represent that you meet these requirements.
              </p>
            </div>
          </SectionCard>

          {/* 4.0 Licence to Use */}
          <SectionCard id="licence" title="4. Licence to use the Site" icon={MousePointer2}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-6 px-2">
              Subject to these Terms, we grant you a limited, revocable, non-exclusive, non-transferable, royalty-free licence to access and use the Site for your personal, non-commercial reading and research. You may:
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 md:gap-6 pl-2 md:pl-6 mb-6">
              <ListItem>read, view and share links to our articles;</ListItem>
              <ListItem>quote short excerpts with clear attribution and a link to the original article, where permitted by applicable fair use or fair dealing rules;</ListItem>
              <ListItem>print or download a single copy of an article for your own personal use; and</ListItem>
              <ListItem>use our interactive tools for their intended purpose.</ListItem>
            </ul>
            <p className="font-semibold text-foreground px-2">All other rights are reserved.</p>
          </SectionCard>

          {/* 5.0 Prohibited Conduct */}
          <SectionCard id="prohibited" title="5. Prohibited conduct" icon={XOctagon}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-6 px-2">
              You must not, and must not permit or assist anyone else to:
            </p>
            <ul className="grid gap-3 pl-2 md:pl-6 mb-6">
              <ListItem>copy, republish, redistribute, syndicate, sell, license or commercially exploit Our Content without our prior written permission;</ListItem>
              <ListItem>scrape, crawl, data-mine or harvest Content in bulk, or use automated tools to access the Site in a way that imposes an unreasonable load on our infrastructure, except under a separate written agreement or as permitted by our robots.txt;</ListItem>
              <ListItem>use Our Content to train, fine-tune or develop machine learning or generative AI models without our prior written permission, or remove or obscure authorship, copyright or other proprietary notices;</ListItem>
              <ListItem>use the Site for any unlawful, fraudulent, deceptive or harmful purpose;</ListItem>
              <ListItem>interfere with, disrupt, overload or attempt to gain unauthorised access to the Site, its servers, networks, accounts or security features;</ListItem>
              <ListItem>introduce malware, viruses, spyware or any other harmful code;</ListItem>
              <ListItem>collect personal information about other users, or use the Site to harass, stalk, threaten or defame anyone;</ListItem>
              <ListItem>impersonate another person or organisation, or misrepresent your affiliation;</ListItem>
              <ListItem>manipulate advertising, including by clicking on ads, generating impressions or using bots, automated scripts or paid services to inflate ad impressions, clicks or conversions, or by encouraging others to do so;</ListItem>
              <ListItem>bypass, disable or circumvent any consent mechanism, paywall, access control, rate limit or security measure; or</ListItem>
              <ListItem>use the Site in a way that infringes the rights of any person or violates applicable law.</ListItem>
            </ul>
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p className="text-sm text-foreground font-medium">We may investigate suspected violations and may suspend or terminate access, remove content, report conduct to authorities, or take other action we consider appropriate.</p>
            </div>
          </SectionCard>

          {/* 6.0 Intellectual Property */}
          <SectionCard id="ip" title="6. Intellectual property" icon={Copyright}>
            <div className="space-y-6 md:space-y-8">
              
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 6.1 Our Content
                </h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed">
                  The Site and Our Content, including articles, graphics, illustrations, logos, page layouts, design elements, quizzes and software, are owned by Axiora Labs or its licensors or contributors and are protected by copyright, trademark and other intellectual property laws.
                </p>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed mt-2">
                  "Axiora", "Axiora Blogs" and "Axiora Labs", together with our logos and branding, are our trademarks or those of our affiliates. You may not use them without our prior written permission, except to link to the Site or to refer to us accurately and fairly.
                </p>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 6.2 Third-party trademarks and content
                </h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed">
                  Our articles discuss third-party companies, products, services and trademarks, including aircraft manufacturers, motorsport teams, technology companies and research organisations. All such trademarks belong to their respective owners. Mentioning a third party does not imply affiliation, sponsorship, endorsement or partnership unless we say so explicitly.
                </p>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed mt-2">
                  Some images or media may be supplied by third parties or used under licence or exceptions. Where required, credit is given in the article or caption.
                </p>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 6.3 Feedback
                </h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed">
                  If you send us feedback, suggestions or ideas, you grant us a non-exclusive, perpetual, royalty-free, irrevocable licence to use them without obligation to compensate you or keep them confidential. Please do not send us information you consider confidential or proprietary.
                </p>
              </div>

            </div>
          </SectionCard>

          {/* 7.0 User Content and comments */}
          <SectionCard id="user-content" title="7. User Content and comments" icon={MessageSquare}>
             
             <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mb-8">
                <div className="p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10">
                  <h4 className="font-bold text-foreground mb-3">7.1 Your responsibility</h4>
                  <p className="text-sm text-muted-foreground dark:text-slate-400">You are solely responsible for User Content you submit, and you represent that you own it or have all rights and permissions needed to post it.</p>
                </div>
                <div className="p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10">
                  <h4 className="font-bold text-foreground mb-3">7.2 Licence to us</h4>
                  <p className="text-sm text-muted-foreground dark:text-slate-400">By submitting User Content, you grant Axiora Labs a worldwide, non-exclusive, royalty-free, transferable, sub-licensable licence to host, store, reproduce, display, adapt for formatting, distribute and promote your User Content. This licence ends when deleted, except for copies retained as required by law.</p>
                </div>
             </div>

             <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">7.3 Prohibited User Content</h3>
             <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-4 px-2">You must not post User Content that:</p>
             <ul className="grid sm:grid-cols-2 gap-3 md:gap-4 pl-2 md:pl-6 mb-8">
               <ListItem>is defamatory, obscene, pornographic, hateful, harassing, threatening, discriminatory or violent;</ListItem>
               <ListItem>infringes copyright, trademark, privacy, publicity or other rights;</ListItem>
               <ListItem>contains spam, chain letters, malware or promotional links;</ListItem>
               <ListItem>contains personal information about another person without their consent;</ListItem>
               <ListItem>is false or misleading, or impersonates another person;</ListItem>
               <ListItem>promotes illegal products, services or activities; or</ListItem>
               <ListItem>is otherwise unlawful or inconsistent with these Terms.</ListItem>
             </ul>

             <div className="space-y-6">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">7.4 Moderation</h3>
                  <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400">We moderate comments and User Content at our discretion. We may remove, edit for formatting, or refuse to publish any User Content at any time and for any reason, without notice. We are not obliged to monitor User Content, and we do not endorse it. You acknowledge that comments represent the views of their authors, not Axiora Labs.</p>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">7.5 No expectation of privacy</h3>
                  <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400">Comments are public. Do not post personal information that you do not want to be publicly visible. Our Privacy Policy explains how we handle personal information.</p>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">7.6 Reporting</h3>
                  <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400">If you see User Content that violates these Terms, please report it to contact@axiorablogs.com with the article URL and details.</p>
                </div>
             </div>
          </SectionCard>

          {/* 8.0 Newsletter */}
          <SectionCard id="newsletter" title="8. Newsletter and communications" icon={MailOpen}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed mb-4 px-2">
              If you subscribe to our newsletter, you consent to receive periodic emails about new articles, features and updates. We will send you a confirmation or welcome email, and every marketing email includes an unsubscribe link. You may unsubscribe at any time; we may still send you service messages about your account or legal changes where necessary.
            </p>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed px-2">
              We may also respond to messages you send through our contact form or email. All communications are governed by our Privacy Policy and applicable anti-spam law.
            </p>
          </SectionCard>

          {/* 9.0 Advertising */}
          <SectionCard id="advertising" title="9. Advertising, sponsorships and affiliate content" icon={Megaphone}>
            
            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">9.1 Advertising</h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-4 pl-2 md:pl-6">
                  The Site may display advertising served by third-party networks, including Google AdSense and Google Ad Manager. Advertising helps support free access to our content.
                </p>
                <ul className="grid gap-3 pl-2 md:pl-6">
                  <ListItem>Ads are selected and delivered by third-party systems, and their appearance does not constitute an endorsement by Axiora Blogs of the advertiser, its products or its claims.</ListItem>
                  <ListItem>We are not responsible for the content, accuracy, legality or practices of third-party advertisers or their landing pages.</ListItem>
                  <ListItem>Advertising may be targeted based on information described in our Privacy Policy. You can manage personalised advertising through the controls described there.</ListItem>
                </ul>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">9.2 Sponsored and affiliate content</h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed">
                  Some articles or sections may be sponsored or paid for by a third party, or may include affiliate links. Where this is the case, we will label the content (for example, "Sponsored", "Paid partnership" or "Affiliate links"). Sponsored content reflects our editorial standards, but the advertiser is responsible for its own claims and products.
                </p>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">9.3 Ad fraud and interference</h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed">
                  You must not click on ads on the Site for the purpose of generating revenue, use automated means to generate impressions or clicks, or interfere with ad delivery or measurement. This conduct may constitute fraud and may result in suspension of access and a claim for damages.
                </p>
              </div>
              
              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">9.4 Reporting advertising</h3>
                <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 pl-2 md:pl-6 leading-relaxed">
                  If you believe an ad on the Site is misleading, illegal or inappropriate, contact contact@axiorablogs.com. We will review it and, where appropriate, block the advertiser or report it to the ad network.
                </p>
              </div>

            </div>
          </SectionCard>

          {/* 10.0 Third-party links */}
          <SectionCard id="third-party" title="10. Third-party links, tools and embedded content" icon={LinkIcon}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed mb-4 px-2">
              The Site may link to or embed content from third-party websites, platforms and tools, including social networks, video hosts, reference sources, AI assistants such as ChatGPT or Gemini, and software documentation. These services are not under our control, and we are not responsible for their content, accuracy, availability or privacy or other practices.
            </p>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed px-2">
              When you follow a third-party link or use an embedded feature, the third party's terms and privacy policy apply. Some embedded features may set cookies or collect information about you; see our Privacy Policy for details.
            </p>
          </SectionCard>

          {/* 11.0 Content Accuracy */}
          <SectionCard id="accuracy" title="11. Content accuracy and no professional advice" icon={CheckSquare}>
            <div className="space-y-6">
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/5 hover:border-primary/30 transition-colors">
                <h4 className="font-bold text-sm md:text-base text-foreground mb-2">11.1 Informational purposes only</h4>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-slate-400">Our Content is provided for general informational and educational purposes only. It is not professional advice and must not be relied on as engineering, medical, veterinary, legal, financial, aviation, safety-critical or other professional advice. Always consult a qualified professional before acting on information you read on the Site.</p>
              </div>
              
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/5 hover:border-primary/30 transition-colors">
                <h4 className="font-bold text-sm md:text-base text-foreground mb-2">11.2 No guarantee of accuracy</h4>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-slate-400">We research and fact-check our articles, but science and technology change quickly. We do not guarantee that Content is complete, accurate, current or error-free. We may update, correct or remove Content at any time without notice. Third-party data, quotes, images and research may contain errors.</p>
              </div>

              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/5 hover:border-primary/30 transition-colors">
                <h4 className="font-bold text-sm md:text-base text-foreground mb-2">11.3 Forward-looking and opinion content</h4>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-slate-400">Some articles include analysis, opinion, predictions or forward-looking statements. These are our views or those of the author at the time of publication and are not guarantees of future outcomes.</p>
              </div>

              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/5 hover:border-primary/30 transition-colors">
                <h4 className="font-bold text-sm md:text-base text-foreground mb-2">11.4 AI-assisted content and tools</h4>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-slate-400">Some Content and interactive features may be produced or supported with AI tools, and quizzes or similar features may generate responses automatically. AI outputs can be inaccurate, incomplete or out of date. Do not rely on them as authoritative, and do not use them for safety-critical decisions.</p>
              </div>
            </div>
          </SectionCard>

          {/* 12, 13, 14, 15 Combined Legal Blocks */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <SectionCard id="disclaimer" title="12. Disclaimer of warranties" icon={FileWarning} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                To the fullest extent permitted by law, the Site and all Content and Services are provided on an "as is" and "as available" basis, without warranties of any kind, whether express, implied or statutory, including implied warranties of merchantability, fitness for a particular purpose, title, accuracy and non-infringement.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                We do not warrant that the Site will be uninterrupted, secure, error-free or free of viruses or other harmful components, or that defects will be corrected. Some jurisdictions do not allow the exclusion of certain warranties, so parts of this section may not apply to you.
              </p>
            </SectionCard>
            
            <SectionCard id="liability" title="13. Limitation of liability" icon={AlertTriangle} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                To the fullest extent permitted by law, Axiora Labs, its affiliates, directors, officers, employees, contributors and licensors will not be liable for any indirect, incidental, special, consequential, exemplary or punitive damages, or for loss of profits, revenue, data, goodwill or business opportunities, arising out of or in connection with your use of, or inability to use, the Site or Content, even if we have been advised of the possibility of such damages.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                To the fullest extent permitted by law, our total aggregate liability for all claims arising out of or relating to the Site or these Terms will not exceed one hundred United States dollars (USD 100) or the equivalent in your local currency.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Nothing in these Terms limits or excludes liability that cannot be limited or excluded by law, including liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, or any liability that mandatory consumer protection law requires us to accept. If you are a consumer in the EEA or the UK, you have statutory rights that these Terms do not affect.
              </p>
            </SectionCard>

            <SectionCard id="indemnification" title="14. Indemnification" icon={Shield} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                You agree to indemnify, defend and hold harmless Axiora Labs, its affiliates, directors, officers, employees, contributors and licensors from any claims, damages, losses, liabilities, costs and expenses (including reasonable legal fees) arising out of or relating to:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground dark:text-slate-400 mb-4 pl-4 list-disc marker:text-primary">
                <li>your use of the Site or Content in breach of these Terms;</li>
                <li>User Content you submit;</li>
                <li>your violation of any law or the rights of any person; or</li>
                <li>your interference with the Site, its security or its advertising.</li>
              </ul>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                We may assume the defence of any matter subject to indemnification, and you agree to cooperate with us.
              </p>
            </SectionCard>

            <SectionCard id="termination" title="15. Termination and suspension" icon={Scissors} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                We may suspend, restrict or terminate your access to the Site, or remove User Content, at any time and without notice if we believe you have breached these Terms, if required by law, or to protect the Site, our users or third parties. We may also discontinue the Site or any feature at any time.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                If your access is terminated, the provisions of these Terms that by their nature should survive termination will continue to apply, including Sections 6, 7.2, 9.3, 11, 12, 13, 14, and 17 to 21.
              </p>
            </SectionCard>
          </div>

          {/* 16.0 Copyright Complaints */}
          <SectionCard id="copyright-complaints" title="16. Copyright and IP complaints" icon={Edit3}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed mb-4 px-2">
              We respect the intellectual property rights of others and respond to valid notices of infringement. If you believe that Content on the Site infringes your copyright, send a written notice to <strong>contact@axioralabs.com</strong> with the subject line "Copyright Notice", including:
            </p>
            <div className="p-5 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10 mb-4">
              <ul className="grid sm:grid-cols-2 gap-3">
                <ListItem>a description of the copyrighted work you believe has been infringed;</ListItem>
                <ListItem>the exact URL or location of the allegedly infringing material;</ListItem>
                <ListItem>your name, address, telephone number and email address;</ListItem>
                <ListItem>a statement that you have a good-faith belief that the use is not authorised by the copyright owner, its agent or the law;</ListItem>
                <ListItem>a statement, made under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorised to act on the owner's behalf; and</ListItem>
                <ListItem>your physical or electronic signature.</ListItem>
              </ul>
            </div>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed px-2">
              We may remove or disable access to the material, notify the uploader, and maintain a record of notices. We may terminate access for users who repeatedly infringe. If you believe material was removed by mistake or misidentification, you may send us a counter-notice with equivalent detail, and we will handle it in accordance with applicable law.
            </p>
          </SectionCard>

          {/* 17, 18, 19, 20 Combined */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <SectionCard id="governing-law" title="17. Governing law and disputes" icon={Scale} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                These Terms and any dispute or claim arising out of or relating to them or the Site are governed by the laws of Sri Lanka, without regard to its conflict-of-law rules. Subject to the paragraph below, you and Axiora Labs agree to the exclusive jurisdiction of the courts of Colombo, Sri Lanka.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Nothing in this section prevents you from bringing a claim in a court that has mandatory jurisdiction over you as a consumer under the laws of your country of residence, or from contacting a consumer protection or data protection authority. Before starting formal proceedings, we encourage you to contact us at contact@axioralabs.com so that we can try to resolve the matter informally.
              </p>
            </SectionCard>
            
            <SectionCard id="changes" title="18. Changes to these Terms" icon={Settings} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                We may revise these Terms from time to time, for example to reflect changes in the Site, the law or our practices. When we do, we will update the "Last updated" date at the top of this page, and we will provide additional notice of material changes where required by law.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Changes take effect when posted. Your continued use of the Site after changes take effect means you accept the revised Terms. If you do not agree, you must stop using the Site.
              </p>
            </SectionCard>

            <SectionCard id="privacy" title="19. Privacy" icon={ShieldCheck} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Our <a href="https://www.axiorablogs.com/privacy-policy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Privacy Policy</a> explains how we collect, use, share and protect personal information, and describes the cookies and third-party advertising technologies used on the Site. It forms part of these Terms.
              </p>
            </SectionCard>

            <SectionCard id="general" title="20. General provisions" icon={Briefcase} className="h-full">
              <ul className="space-y-3 text-sm text-muted-foreground dark:text-slate-400">
                <li><strong className="text-foreground">Severability:</strong> If any provision is found invalid, it will be limited/removed, and the rest will continue in force.</li>
                <li><strong className="text-foreground">No waiver:</strong> Our failure to enforce a provision is not a waiver.</li>
                <li><strong className="text-foreground">Entire agreement:</strong> These Terms and Privacy Policy supersede any prior agreements.</li>
                <li><strong className="text-foreground">Assignment:</strong> You may not assign rights without our consent. We may assign ours to an affiliate or successor.</li>
                <li><strong className="text-foreground">Force majeure:</strong> We are not liable for delays caused by events beyond our reasonable control (e.g., natural disasters, cyberattacks).</li>
                <li><strong className="text-foreground">Language:</strong> Written in English. English version prevails if there is a conflict.</li>
              </ul>
            </SectionCard>
          </div>

          {/* 21.0 Contact Us - Footer Card */}
          <motion.section 
            id="contact"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-16 bg-card dark:bg-gradient-to-br dark:from-white/10 dark:to-white/5 border border-border/50 dark:border-white/10 text-center shadow-lg"
          >
            <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.02] dark:opacity-[0.05] mix-blend-overlay pointer-events-none" />
            <div className="relative z-10">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 backdrop-blur-xl border border-primary/20 dark:border-primary/30">
                <Mail className="w-7 h-7 md:w-8 md:h-8 text-primary" />
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-foreground mb-3 md:mb-4">21. Contact us</h2>
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 max-w-2xl mx-auto mb-8 md:mb-10">
                If you have questions about these Terms, please contact Axiora Labs.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 mb-8">
                <a href="mailto:contact@axioralabs.com" className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-md dark:shadow-[0_0_20px_rgba(var(--primary),0.4)] flex items-center justify-center gap-2">
                  Email Us <ArrowRight className="w-4 h-4" />
                </a>
                <a href="https://axioralabs.com" target="_blank" rel="noopener noreferrer" className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-secondary dark:bg-white/10 hover:bg-secondary/80 dark:hover:bg-white/20 text-secondary-foreground dark:text-white font-bold border border-border/50 dark:border-white/10 transition-all backdrop-blur-md flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4" /> axioralabs.com
                </a>
              </div>
              
              <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-6 py-4 rounded-xl bg-background/50 dark:bg-black/20 border border-border/50 dark:border-white/5 mx-auto text-left">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-sm font-semibold text-foreground">Axiora Labs — Legal</span>
                </div>
                <span className="hidden sm:block text-border dark:text-white/20">|</span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-xs md:text-sm text-muted-foreground">180/A, Ragama Horape, Ragama, Sri Lanka</span>
                </div>
              </div>
            </div>
          </motion.section>

        </div>
      </main>
    </div>
  );
}

// --- Sub-components (Reused for consistency) ---

function SectionCard({ id, title, icon: Icon, children, className = "" }: any) {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`scroll-mt-24 md:scroll-mt-32 p-6 md:p-8 lg:p-10 rounded-[1.5rem] md:rounded-[2rem] bg-card dark:bg-white/[0.02] border border-border/50 dark:border-white/5 backdrop-blur-xl shadow-sm dark:shadow-2xl hover:border-border dark:hover:bg-white/[0.04] dark:hover:border-white/10 transition-all duration-500 group relative overflow-hidden ${className}`}
    >
      <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-primary/5 rounded-full blur-2xl md:blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      <div className="relative z-10">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-foreground mb-6 md:mb-8 flex items-center gap-3 md:gap-4 tracking-tight">
          <div className="p-2.5 md:p-3 rounded-xl bg-secondary dark:bg-white/5 border border-border/50 dark:border-white/10 group-hover:bg-primary/10 dark:group-hover:bg-primary/20 group-hover:border-primary/20 dark:group-hover:border-primary/30 group-hover:text-primary transition-all duration-300">
            <Icon className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          {title}
        </h2>
        {children}
      </div>
    </motion.section>
  );
}

function ListItem({ children }: any) {
  return (
    <li className="flex items-start gap-2 md:gap-3 text-sm md:text-base text-muted-foreground dark:text-slate-300">
      <span className="mt-1.5 md:mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0 dark:shadow-[0_0_8px_rgba(var(--primary),0.8)]" />
      <span className="leading-relaxed">{children}</span>
    </li>
  );
}