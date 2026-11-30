'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Info, 
  Database, 
  Settings, 
  Globe, 
  Scale, 
  Share2, 
  HardDrive, 
  Lock, 
  UserCheck, 
  Baby, 
  Link as LinkIcon, 
  Edit3, 
  Mail, 
  MapPin, 
  Building,
  ArrowRight,
  ChevronRight,
  Megaphone,
  PieChart,
  Sliders,
  Bot
} from 'lucide-react';

export default function PrivacyPolicy() {
  const lastUpdated = "16 November 2026";

  const sections = [
    { id: "intro", title: "1. Introduction", icon: Info },
    { id: "who-we-are", title: "2. Who We Are", icon: Building },
    { id: "info-collect", title: "3. Info We Collect", icon: Database },
    { id: "how-we-use", title: "4. How We Use", icon: Settings },
    { id: "legal-basis", title: "5. Legal Basis", icon: Scale },
    { id: "advertising", title: "6. Advertising", icon: Megaphone },
    { id: "analytics", title: "7. Analytics", icon: PieChart },
    { id: "how-we-share", title: "8. Info Sharing", icon: Share2 },
    { id: "international", title: "9. Data Transfers", icon: Globe },
    { id: "retention", title: "10. Retention", icon: HardDrive },
    { id: "security", title: "11. Security", icon: Lock },
    { id: "rights", title: "12. Your Rights", icon: UserCheck },
    { id: "choices", title: "13. Choices & Controls", icon: Sliders },
    { id: "children", title: "14. Children", icon: Baby },
    { id: "links", title: "15. External Links", icon: LinkIcon },
    { id: "ai", title: "16. AI Tools", icon: Bot },
    { id: "changes", title: "17. Policy Changes", icon: Edit3 },
    { id: "contact", title: "18. Contact Us", icon: Mail },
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
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground dark:text-white/80">Transparency First</span>
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4 md:mb-6 text-foreground drop-shadow-sm dark:drop-shadow-2xl">
            Privacy Policy
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed px-2">
            Your privacy is our priority. Discover how Axiora Blogs protects, uses, and respects your digital footprint in a connected world.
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

          {/* 1.0 Introduction */}
          <SectionCard id="intro" title="1. Introduction and scope" icon={Info}>
            <p className="text-base md:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed mb-6">
              Axiora Blogs is a Science, Technology, Engineering and Mathematics (STEM) publication operated by Axiora Labs ("Axiora Labs", "we", "us" or "our"). This Privacy Policy explains what personal information we collect when you visit or interact with the Site, why we collect it, how we use and share it, how long we keep it, and the rights and choices available to you.
            </p>
            <div className="p-5 md:p-6 rounded-2xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10 backdrop-blur-md space-y-4">
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed">
                This Policy applies to the Site and all of its features, including our articles, news pages, newsletter, comment sections, contact form, search, social sharing buttons and interactive tools such as our article quizzes. It also explains how cookies and similar technologies are used on the Site, including cookies set by Google and other third-party advertising and analytics partners.
              </p>
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 leading-relaxed">
                This Policy does not apply to third-party websites, apps or services that we link to, or to other Axiora Labs products and websites, which are governed by their own privacy notices. Where we link to a third party, we encourage you to read that party's privacy policy before providing personal information.
              </p>
              <p className="text-sm md:text-base font-medium text-foreground leading-relaxed pt-2 border-t border-border/50 dark:border-white/10">
                By using the Site you acknowledge that you have read and understood this Policy. If you do not agree with it, please do not use the Site.
              </p>
            </div>
          </SectionCard>

          {/* 2.0 Who We Are */}
          <SectionCard id="who-we-are" title="2. Who we are" icon={Building}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-300 leading-relaxed mb-6">
              We are the data controller for the personal information described in this Policy, except where a third party such as Google acts as an independent controller of information it collects through its own cookies and advertising services. In those cases, that third party's privacy policy applies to its processing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <BentoItem icon={Building} label="Publisher / Data Controller" value="Axiora Labs" />
              <BentoItem icon={Globe} label="Website" value="https://www.axiorablogs.com" />
              <BentoItem icon={Mail} label="Privacy Contact" value="contact@axioralabs.com" />
              <BentoItem icon={Mail} label="General Support" value="contact@axiorablogs.com" />
              <div className="sm:col-span-2">
                <BentoItem icon={MapPin} label="Registered Address" value="180/A, Ragama Horape, Ragama, Sri Lanka" />
              </div>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-6 text-center">
              You can contact us about privacy matters at contact@axioralabs.com, or by post at 180/A, Ragama Horape, Ragama, Sri Lanka. We aim to respond to privacy requests within 30 days, and in any event within the time required by applicable law.
            </p>
          </SectionCard>

          {/* 3.0 Information We Collect */}
          <SectionCard id="info-collect" title="3. Information we collect" icon={Database}>
            <div className="space-y-8">
              {/* 3.1 Directly */}
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 3.1 Information you give us directly
                </h3>
                <ul className="grid gap-3 pl-2 md:pl-6">
                  <ListItem><strong>Contact form and email:</strong> your name, email address, subject and the content of your message, plus any attachments you send.</ListItem>
                  <ListItem><strong>Newsletter:</strong> your email address, subscription date and engagement data such as whether you opened an email or clicked a link.</ListItem>
                  <ListItem><strong>Comments:</strong> your comment text, the display name you choose (optional), the article you commented on, and the time of posting. If you sign in through a third-party comment provider, that provider may share a profile identifier or avatar with us.</ListItem>
                  <ListItem><strong>Engagement features:</strong> when you like an article, take a quiz, or use a similar interactive tool, we may record non-identifying interaction data linked to your browser session, such as which article you engaged with and your score.</ListItem>
                  <ListItem><strong>Correspondence:</strong> information you provide when you report a problem, request a correction, submit a copyright complaint, or enter a promotion.</ListItem>
                </ul>
                <p className="text-sm md:text-base text-muted-foreground mt-4 pl-2 md:pl-6">You are not required to provide personal information to read the Site. However, some features (such as commenting or subscribing) cannot work without it.</p>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              {/* 3.2 Automatically */}
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 3.2 Information collected automatically
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-4 pl-2 md:pl-6">When you browse the Site, we and our service providers automatically collect technical information, including:</p>
                <ul className="grid sm:grid-cols-2 gap-3 pl-2 md:pl-6 mb-4">
                  <ListItem>IP address and approximate location derived from it (country, region and city level)</ListItem>
                  <ListItem>Browser type and version, device type, operating system, screen size and language</ListItem>
                  <ListItem>Pages viewed, links clicked, time spent on a page, scroll and interaction events</ListItem>
                  <ListItem>Referring and exit pages, search terms that led you to the Site, and campaign parameters</ListItem>
                  <ListItem>Date and time of each visit, and error and performance logs</ListItem>
                </ul>
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6">We collect this information through server logs, cookies, pixels, local storage and similar technologies. Some of it is collected by third parties such as Google Analytics and Google's advertising services, as described in Sections 6 and 7.</p>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              {/* 3.3 Cookies */}
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 3.3 Cookies and similar technologies
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-6 pl-2 md:pl-6">Cookies are small text files placed on your device. We also use pixels, software development kits and local storage. The table below summarises the categories we use.</p>
                
                <DataTable 
                  headers={["Category", "What it does", "Examples", "Typical duration"]}
                  rows={[
                    ["Strictly necessary", "Keeps the Site secure and working, including load balancing, spam protection and consent choices", "Consent record, security and anti-bot cookies", "Session to 12 months"],
                    ["Preferences", "Remembers choices such as light or dark theme", "Theme preference", "Up to 12 months"],
                    ["Analytics", "Helps us understand how readers use the Site so we can improve it", "Google Analytics 4 (_ga, _ga_*)", "Up to 2 years"],
                    ["Advertising", "Measures and personalises advertising, limits how often you see an ad, and detects invalid traffic", "Google advertising cookies, including _gcl_*, IDE/DSID and similar identifiers", "Up to 13 months, or as set by the provider"],
                    ["Social and embedded media", "Supports sharing buttons and embedded content from third-party platforms", "Platform share and embed cookies", "Set by the third party"]
                  ]}
                />
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6 mt-4">
                  Cookie names, providers and durations may change as we update the Site or our providers update their services. Where required by law, we ask for your consent before setting non-essential cookies, and you can change or withdraw that consent at any time through the Cookie settings (or Privacy settings) link in the Site footer.
                </p>
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6 mt-2">
                  You can also block or delete cookies through your browser settings. Blocking strictly necessary cookies may stop parts of the Site from working.
                </p>
              </div>

              <div className="h-px w-full bg-border/50 dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent" />

              {/* 3.4 Third parties */}
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" /> 3.4 Information from third parties
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-4 pl-2 md:pl-6">We may receive limited information from:</p>
                <ul className="grid gap-3 pl-2 md:pl-6 mb-4">
                  <ListItem><strong>Analytics and advertising partners</strong>, such as aggregated audience, impression, click and conversion data, and approximate location.</ListItem>
                  <ListItem><strong>Comment and newsletter providers</strong>, such as a profile identifier, avatar or delivery and engagement status.</ListItem>
                  <ListItem><strong>Social platforms</strong>, if you interact with our content or share buttons, in accordance with your settings on those platforms.</ListItem>
                  <ListItem><strong>Public sources and authorities</strong>, where relevant to a legal claim or a request you have made.</ListItem>
                </ul>
                <div className="p-4 rounded-xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/10 ml-2 md:ml-6 mt-4">
                  <p className="text-sm text-foreground font-medium">We do not buy personal information from data brokers, and we do not intentionally collect sensitive personal information (such as health, biometric, religious or precise geolocation data) through the Site.</p>
                </div>
              </div>

            </div>
          </SectionCard>

          {/* 4.0 How We Use Information */}
          <SectionCard id="how-we-use" title="4. How we use information" icon={Settings}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-6 px-2">We use personal information to:</p>
            <div className="grid sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
              <UseCard text="operate, maintain, secure and improve the Site and its content;" />
              <UseCard text="respond to messages, correction requests and copyright complaints;" />
              <UseCard text="send newsletter updates to subscribers until they unsubscribe;" />
              <UseCard text="display, moderate and manage comments and other user content;" />
              <UseCard text="understand readership trends and measure the performance of our content and campaigns;" />
              <UseCard text="measure, deliver and improve advertising, including limiting ad frequency and detecting invalid traffic;" />
              <UseCard text="comply with legal obligations and enforce our Terms & Conditions;" />
              <UseCard text="detect, prevent and address fraud, spam, abuse, security incidents and technical problems; and" />
              <UseCard text="establish, exercise or defend legal claims." />
            </div>
            <div className="relative p-5 md:p-6 rounded-2xl bg-primary/5 dark:bg-gradient-to-br dark:from-primary/10 dark:to-transparent border border-primary/20 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
              <p className="relative z-10 text-sm md:text-base text-foreground dark:text-slate-300 font-medium mb-3">
                We do not sell your personal information for money. However, when advertising cookies are used to show you interest-based advertising across other websites, that activity may be treated as "sharing" or a "sale" of personal information under some US state privacy laws, including the California Consumer Privacy Act as amended. Section 12.4 explains how to opt out.
              </p>
              <p className="relative z-10 text-sm md:text-base text-foreground dark:text-slate-300 font-medium">
                We do not use your personal information for decisions that produce legal or similarly significant effects based solely on automated processing.
              </p>
            </div>
          </SectionCard>

          {/* 5.0 Legal Bases */}
          <SectionCard id="legal-basis" title="5. Legal bases for processing (EEA, UK and Switzerland)" icon={Scale}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-6 px-2">If you are in the European Economic Area, the United Kingdom or Switzerland, we rely on the following legal bases:</p>
            
            <DataTable 
              headers={["Processing", "Legal basis"]}
              rows={[
                ["Newsletter subscriptions, comments, and non-essential analytics or advertising cookies", "Consent, which you may withdraw at any time"],
                ["Responding to your inquiries and providing requested features", "Performance of a contract, or steps taken at your request before entering a contract"],
                ["Site security, fraud and invalid-traffic prevention, basic measurement, and improving our content", "Our legitimate interests in operating a secure and sustainable publication, balanced against your rights"],
                ["Complying with legal obligations, and establishing or defending legal claims", "Legal obligation, or our legitimate interests in legal claims"]
              ]}
            />
            
            <p className="text-sm md:text-base text-muted-foreground mt-4 pl-2">
              Where we rely on legitimate interests, you may object at any time by contacting us. Where we rely on consent, refusing or withdrawing consent will not affect the lawfulness of processing carried out before withdrawal.
            </p>
          </SectionCard>

          {/* 6.0 Advertising */}
          <SectionCard id="advertising" title="6. Advertising, Google and your choices" icon={Megaphone}>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">6.1 Google advertising services</h3>
                <p className="text-sm md:text-base text-muted-foreground mb-4">We may display advertising on the Site through Google and other third-party advertising vendors, including Google AdSense and Google Ad Manager. Advertising helps us keep our STEM content free to read. When Google advertising services are used on the Site, the following disclosures apply:</p>
                <ul className="grid gap-3 pl-2 md:pl-6 mb-4">
                  <ListItem>Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites.</ListItem>
                  <ListItem>Google's use of advertising cookies enables it and its partners to serve ads to users based on their visits to this Site and/or other sites on the Internet.</ListItem>
                  <ListItem>You may opt out of personalised advertising by visiting Google Ads Settings at <a href="https://adssettings.google.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">https://adssettings.google.com</a>.</ListItem>
                  <ListItem>You can also opt out of a third-party vendor's use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a> or, in Europe, <a href="https://www.youronlinechoices.eu/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Your Online Choices</a>.</ListItem>
                  <ListItem>Opting out of personalised advertising does not mean you will stop seeing ads. You may still see non-personalised or contextual ads, and ads may still use cookies for frequency capping, aggregated reporting and fraud prevention.</ListItem>
                  <ListItem>For information about how Google uses information from sites that use its services, see <a href="https://policies.google.com/technologies/partner-sites" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/partner-sites</a>. Google's own privacy practices are described at <a href="https://policies.google.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a>.</ListItem>
                </ul>
                <p className="text-sm text-muted-foreground pl-2 md:pl-6">Google and other ad technology providers may act as independent controllers for the information they collect through their advertising services. We do not control their data practices, and we encourage you to review their policies and use the controls they provide.</p>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">6.2 Consent for personalised advertising</h3>
                <p className="text-sm md:text-base text-muted-foreground mb-4">Where we serve personalised advertising to users in the EEA, the UK or Switzerland, we use a consent management platform that is certified by Google for that purpose. Before advertising cookies are used for personalisation, measurement or other non-essential purposes, we ask for your consent, and we pass your choices to Google using its consent signals (including Google Consent Mode).</p>
                <p className="text-sm md:text-base text-muted-foreground">You can review or change your choices at any time through the Cookie settings link in the Site footer. Withdrawing consent stops future personalised advertising, but does not affect processing that already took place. If you do not consent, you may still see ads that are contextual or otherwise limited, and those ads may use limited data for aggregated reporting, frequency capping and fraud prevention.</p>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">6.3 Our advertising standards</h3>
                <ul className="grid gap-3 pl-2 md:pl-6">
                  <ListItem>We do not knowingly allow interest-based advertising to be served to children, and we do not permit advertising that is directed at children.</ListItem>
                  <ListItem>We do not allow advertising for illegal products or services, or for content that promotes violence, hatred or discrimination.</ListItem>
                  <ListItem>Ads displayed on the Site are selected by third-party systems. Their appearance is not an endorsement by Axiora Blogs, and we are not responsible for the products, services or claims of advertisers.</ListItem>
                  <ListItem>If you believe an ad on the Site is misleading, illegal or inappropriate, please report it to contact@axiorablogs.com so we can review and, where appropriate, block the advertiser.</ListItem>
                </ul>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">6.4 Invalid traffic and ad fraud</h3>
                <p className="text-sm md:text-base text-muted-foreground">We do not click on our own ads, and we do not permit anyone to generate automated or artificial impressions, clicks or conversions on the Site. Prohibited activity of this kind is a breach of our Terms & Conditions. We and our advertising partners may use cookies, device signals and traffic analysis to detect and prevent invalid activity.</p>
              </div>
            </div>
          </SectionCard>

          {/* 7.0 Analytics */}
          <SectionCard id="analytics" title="7. Analytics" icon={PieChart}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-4 px-2">
              We use Google Analytics 4 to understand how readers use the Site, such as which articles are popular, how readers navigate the Site and how well pages perform. Google Analytics collects information such as your IP address (which Google may truncate or anonymise), device and browser details, and interaction events. We configure analytics so that it is used for aggregated reporting and does not identify you by name.
            </p>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 px-2">
              You can opt out of Google Analytics by installing the <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>, by blocking analytics cookies in your browser, or by declining analytics cookies in our consent tool. We do not combine analytics data with information that directly identifies you, and we do not use it to make automated decisions about you.
            </p>
          </SectionCard>

          {/* 8.0 How We Share */}
          <SectionCard id="how-we-share" title="8. How we share information" icon={Share2}>
            <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 mb-6 px-2">We share personal information only as described below:</p>
            <ul className="grid gap-4 pl-2 md:pl-6 mb-6">
              <ListItem><strong>Service providers.</strong> Hosting, content delivery, database, email delivery, comment moderation, analytics, security and customer support providers who process information on our behalf under contractual confidentiality and data protection obligations.</ListItem>
              <ListItem><strong>Advertising partners.</strong> Google and other advertising vendors and their partners, which may collect information through cookies and similar technologies as described in Section 6, and which may act as independent controllers for their own purposes.</ListItem>
              <ListItem><strong>Legal and safety.</strong> Courts, regulators, law enforcement or other authorities where required by law, or where we believe disclosure is necessary to protect our rights, your safety or the safety of others, or to investigate fraud or security issues.</ListItem>
              <ListItem><strong>Business transfers.</strong> A successor or prospective acquirer in connection with a merger, acquisition, financing, reorganisation or sale of assets, subject to appropriate confidentiality protections.</ListItem>
              <ListItem><strong>Aggregated or de-identified information.</strong> Statistics about readership that do not identify you, which we may publish or share with partners and advertisers.</ListItem>
              <ListItem><strong>With your consent.</strong> Any other party, where you have asked us to share information or have given clear consent.</ListItem>
            </ul>
            <p className="font-medium text-foreground text-sm md:text-base px-2">
              We require service providers to protect personal information and to use it only for the purposes for which we engaged them. We do not sell personal information for money, and we do not share it with third parties for their own direct marketing.
            </p>
          </SectionCard>

          {/* 9.0 International Transfers & 11.0 Security combined grid */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <SectionCard id="international" title="9. International transfers" icon={Globe} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                Axiora Labs is based in Sri Lanka, and the Site is accessible worldwide. Our service providers and advertising partners may process information in countries other than your own, including the United States, the European Union and the United Kingdom. Those countries may have data protection laws that differ from the laws in your country.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Where we transfer personal information out of the EEA, the UK or Switzerland, we rely on appropriate safeguards, such as the European Commission's Standard Contractual Clauses, the UK International Data Transfer Addendum, or a provider's certification under an recognised framework, together with additional technical and organisational measures where required. You can request more information about these safeguards by contacting us.
              </p>
            </SectionCard>

            <SectionCard id="security" title="11. Security" icon={Lock} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                We use reasonable technical and organisational safeguards designed to protect personal information against unauthorised access, loss, misuse and alteration. These include encrypted connections (HTTPS), access controls, least-privilege administration, provider security controls and regular review of our practices.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                No method of transmission over the Internet or method of electronic storage is completely secure. While we work to protect your information, we cannot guarantee absolute security. If we become aware of a breach that affects your personal information and that requires notification under applicable law, we will notify you and the relevant authorities as required.
              </p>
            </SectionCard>
          </div>

          {/* 10.0 Retention */}
          <SectionCard id="retention" title="10. How long we keep information" icon={HardDrive}>
            <p className="text-muted-foreground dark:text-slate-400 text-sm md:text-base leading-relaxed mb-6 px-2">We keep personal information only for as long as necessary for the purposes described in this Policy, and then delete or anonymise it.</p>
            
            <DataTable 
              headers={["Information", "Retention period"]}
              rows={[
                ["Contact form and email correspondence", "Up to 24 months after the matter is resolved"],
                ["Newsletter subscription", "Until you unsubscribe, then up to 30 days in suppression records to honour your opt-out"],
                ["Comments", "Until you or a moderator deletes the comment, or up to 24 months after the article is archived"],
                ["Server and security logs", "Up to 12 months"],
                ["Analytics data", "Up to 14 months in Google Analytics, and longer in aggregated form"],
                ["Advertising and consent records", "As required by our providers and applicable law, typically up to 13 months for advertising cookies and up to 24 months for consent records"],
                ["Legal and copyright claims", "For the duration of the claim and any applicable limitation period"]
              ]}
            />
            
            <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mt-4 px-2">
              Where a legal obligation requires a longer retention period, or where information is needed for a legal claim, we may keep it for longer.
            </p>
          </SectionCard>

          {/* 12.0 Your Rights */}
          <SectionCard id="rights" title="12. Your privacy rights" icon={UserCheck}>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">12.1 Rights available to everyone</h3>
                <p className="text-sm md:text-base text-muted-foreground mb-4">Subject to applicable law, you may ask us to:</p>
                <ul className="grid sm:grid-cols-2 gap-3 pl-2 md:pl-6 mb-4">
                  <ListItem>confirm whether we hold personal information about you, and provide access to it;</ListItem>
                  <ListItem>correct inaccurate or incomplete information;</ListItem>
                  <ListItem>delete information we no longer need;</ListItem>
                  <ListItem>restrict or object to certain processing;</ListItem>
                  <ListItem>provide a portable copy of information you gave us;</ListItem>
                  <ListItem>withdraw consent where we rely on it; and</ListItem>
                  <ListItem>explain how we use your information.</ListItem>
                </ul>
                <p className="text-sm md:text-base text-muted-foreground">To exercise a right, email contact@axioralabs.com with enough detail for us to understand your request. We may need to verify your identity before acting, and we will respond within the time required by law (generally 30 days, or 45 days for California requests). Exercising your rights is free, and we will not discriminate against you for doing so.</p>
              </div>

              <div className="border-t border-border/50 dark:border-white/10 pt-8">
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">12.2 EEA and UK (GDPR and UK GDPR)</h3>
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6">
                  You have the rights listed in Section 12.1, including the right to object to processing based on legitimate interests and the right to lodge a complaint with your local supervisory authority. You can find your authority at <a href="https://edpb.europa.eu/about-edpb/about-edpb/members_en" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">https://edpb.europa.eu/about-edpb/about-edpb/members_en</a> (EEA) or <a href="https://ico.org.uk" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">https://ico.org.uk</a> (UK). We would appreciate the chance to address your concern first.
                </p>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">12.3 Sri Lanka (Personal Data Protection Act No. 9 of 2022)</h3>
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6">
                  You have rights of access, correction, erasure and restriction, and the right to object to certain processing, in accordance with the Personal Data Protection Act No. 9 of 2022 and its phased implementation. You may also complain to the Data Protection Authority of Sri Lanka. Our contact for data protection matters is contact@axioralabs.com.
                </p>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">12.4 California (CCPA and CPRA)</h3>
                <p className="text-sm md:text-base text-muted-foreground mb-4 pl-2 md:pl-6">If you are a California resident, you have the right to:</p>
                <ul className="grid gap-3 pl-2 md:pl-10 mb-4">
                  <ListItem>know the categories and specific pieces of personal information we have collected, the sources, the purposes and the categories of third parties with whom we share it;</ListItem>
                  <ListItem>delete personal information we have collected from you, subject to legal exceptions;</ListItem>
                  <ListItem>correct inaccurate personal information;</ListItem>
                  <ListItem>opt out of the "sale" or "sharing" of personal information, including sharing for cross-context behavioural advertising;</ListItem>
                  <ListItem>limit the use and disclosure of sensitive personal information (we do not intentionally collect sensitive personal information);</ListItem>
                  <ListItem>non-discrimination for exercising your rights; and</ListItem>
                  <ListItem>use an authorised agent to submit a request on your behalf, subject to verification.</ListItem>
                </ul>
                <p className="text-sm md:text-base text-muted-foreground mb-4 pl-2 md:pl-6">
                  We do not sell personal information for money. Because advertising cookies may involve "sharing" for cross-context behavioural advertising, you can opt out by using the Do Not Sell or Share My Personal Information link in our consent tool or footer, by declining advertising cookies, or by enabling the Global Privacy Control (GPC) signal in a supported browser. We honour GPC signals as a valid opt-out request.
                </p>
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6">
                  We do not knowingly sell or share the personal information of consumers under 16 years of age.
                </p>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">12.5 Other US states</h3>
                <p className="text-sm md:text-base text-muted-foreground pl-2 md:pl-6">
                  Residents of Virginia, Colorado, Connecticut, Utah, Texas, Oregon, Montana and other states with comprehensive privacy laws may have similar rights to access, correct, delete and obtain a copy of personal information, and to opt out of targeted advertising, sale and certain profiling. You can exercise these rights using the contact details above or the opt-out controls described in Section 13. If we decline a request, you may appeal by replying to our decision, and we will explain the outcome.
                </p>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">12.6 Other jurisdictions</h3>
                <ul className="grid gap-3 pl-2 md:pl-6">
                  <ListItem><strong>Brazil (LGPD):</strong> you may confirm processing, access, correct, anonymise or delete unnecessary data, port data and revoke consent.</ListItem>
                  <ListItem><strong>Canada (PIPEDA and provincial laws):</strong> you may request access to your information, challenge its accuracy and request correction or deletion.</ListItem>
                  <ListItem><strong>Australia and New Zealand:</strong> you may request access and correction under the Australian Privacy Act 1988 (including recent amendments) and the New Zealand Privacy Act 2020, and may complain to the Office of the Australian Information Commissioner or the Office of the Privacy Commissioner (NZ).</ListItem>
                </ul>
              </div>
            </div>
          </SectionCard>

          {/* 13.0 Choices and controls */}
          <SectionCard id="choices" title="13. Your choices and controls" icon={Sliders}>
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5">
                <h4 className="font-bold text-foreground mb-2">13.1 Cookies and consent</h4>
                <p className="text-sm text-muted-foreground">Use the Cookie settings link in the Site footer to accept, refuse or customise non-essential cookies, and to withdraw consent at any time. You can also clear cookies and site data through your browser.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5">
                <h4 className="font-bold text-foreground mb-2">13.2 Personalised advertising</h4>
                <p className="text-sm text-muted-foreground">Use Google Ads Settings at <a href="https://adssettings.google.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">https://adssettings.google.com</a>, <a href="https://aboutads.info/choices" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>, or <a href="https://youronlinechoices.eu" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">youronlinechoices.eu</a> to manage interest-based advertising from Google and other participating companies. These choices are device and browser specific, so you may need to repeat them on each device.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5">
                <h4 className="font-bold text-foreground mb-2">13.3 Global Privacy Control and Do Not Track</h4>
                <p className="text-sm text-muted-foreground">We honour Global Privacy Control signals as an opt-out of sale and sharing where required. Some browsers also send a "Do Not Track" signal; because there is no common industry standard for responding to it, we do not currently respond to Do Not Track separately from the controls described in this Policy.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5">
                <h4 className="font-bold text-foreground mb-2">13.4 Newsletter</h4>
                <p className="text-sm text-muted-foreground">Every newsletter includes an unsubscribe link, and you can also email us to be removed. We keep a minimal suppression record so that we do not contact you again by mistake.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5">
                <h4 className="font-bold text-foreground mb-2">13.5 Comments</h4>
                <p className="text-sm text-muted-foreground">You can ask us to remove a comment you posted by emailing us with the article URL and the comment details. Removing a comment does not remove copies that others may have made or that search engines may have cached.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5">
                <h4 className="font-bold text-foreground mb-2">13.6 Browser and device controls</h4>
                <p className="text-sm text-muted-foreground">Most browsers let you block or delete cookies, and mobile devices let you limit ad tracking. These controls vary by browser and device; see your browser or device help pages for instructions.</p>
              </div>
            </div>
          </SectionCard>

          {/* 14, 15, 16, 17 Combined */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <SectionCard id="children" title="14. Children's privacy" icon={Baby} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                The Site is a general-audience STEM publication and is not directed to children. We do not knowingly collect personal information from children under 13 (or under 16 where required by local law, including in parts of the EEA). We do not knowingly permit interest-based advertising to be served to children, and we do not create audiences for advertising based on children's data.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                If you are a parent or guardian and believe that a child has provided us with personal information, please contact us at contact@axioralabs.com and we will delete the information promptly. If we learn that we have collected personal information from a child without appropriate consent, we will take reasonable steps to remove it.
              </p>
            </SectionCard>
            
            <SectionCard id="links" title="15. External links and third-party services" icon={LinkIcon} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed mb-4">
                Our articles link to external websites and may embed or link to third-party tools and platforms, including social networks, video hosts and AI assistants such as ChatGPT or Gemini. These services are not operated by us, and their privacy practices are governed by their own policies. We are not responsible for the content or privacy practices of external sites.
              </p>
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Some features may send limited information to a third party. For example, when you use an AI chat link, the article title and URL may be passed to that provider. Please review the relevant provider's privacy policy before using these features.
              </p>
            </SectionCard>
            
            <SectionCard id="ai" title="16. AI-assisted content and tools" icon={Bot} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                Some articles and interactive features may be produced or supported with the help of AI tools, and our quizzes and similar features may generate responses automatically. AI outputs can be inaccurate or incomplete. Information you enter into an interactive tool may be processed to generate the response, and we do not use it to identify you. AI-generated content is for general information only and is not professional advice.
              </p>
            </SectionCard>

            <SectionCard id="changes" title="17. Changes to this Policy" icon={Edit3} className="h-full">
              <p className="text-muted-foreground dark:text-slate-400 text-sm leading-relaxed">
                We may update this Privacy Policy to reflect changes in our practices, our providers or the law. When we make changes, we will update the "Last updated" date at the top of this page, and we will provide additional notice for material changes where required by law. Your continued use of the Site after an update means you accept the revised Policy, to the extent permitted by law.
              </p>
            </SectionCard>
          </div>

          {/* 18.0 Contact Us - Footer Card */}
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
              <h2 className="text-2xl md:text-4xl font-extrabold text-foreground mb-3 md:mb-4">18. Contact us and complaints</h2>
              <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 max-w-2xl mx-auto mb-8 md:mb-10">
                If you have questions, concerns or complaints about this Policy or how we handle personal information, please contact:
              </p>
              
              <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-6 py-4 rounded-xl bg-background/50 dark:bg-black/20 border border-border/50 dark:border-white/5 mx-auto text-left mb-8">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-sm font-semibold text-foreground">Axiora Labs — Privacy Team</span>
                </div>
                <span className="hidden sm:block text-border dark:text-white/20">|</span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-xs md:text-sm text-muted-foreground">180/A, Ragama Horape, Ragama, Sri Lanka</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 mb-8">
                <a href="mailto:contact@axioralabs.com" className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-md dark:shadow-[0_0_20px_rgba(var(--primary),0.4)] flex items-center justify-center gap-2">
                  Email Us <ArrowRight className="w-4 h-4" />
                </a>
                <a href="https://www.axiorablogs.com" target="_blank" rel="noopener noreferrer" className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-secondary dark:bg-white/10 hover:bg-secondary/80 dark:hover:bg-white/20 text-secondary-foreground dark:text-white font-bold border border-border/50 dark:border-white/10 transition-all backdrop-blur-md flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4" /> axiorablogs.com
                </a>
              </div>
              
              <p className="text-xs text-muted-foreground mt-8 max-w-2xl mx-auto">
                We will review your complaint and respond within the time required by applicable law. If you are not satisfied with our response, you may complain to your local data protection authority or supervisory authority, including the Data Protection Authority of Sri Lanka, the Information Commissioner's Office in the UK, or the supervisory authority in your EEA country of residence.
              </p>
            </div>
          </motion.section>

        </div>
      </main>
    </div>
  );
}

// --- Sub-components for ultra-clean, reusable code ---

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

function BentoItem({ icon: Icon, label, value }: any) {
  return (
    <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5 flex items-start gap-3 md:gap-4 group hover:border-primary/30 transition-colors">
      <div className="p-2 rounded-lg bg-background dark:bg-white/5 text-muted-foreground group-hover:text-primary transition-colors shrink-0">
        <Icon className="w-4 h-4 md:w-5 md:h-5" />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1 truncate">{label}</div>
        <div className="text-sm md:text-base text-foreground font-medium truncate">{value}</div>
      </div>
    </div>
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

function UseCard({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 p-3 md:p-4 rounded-xl bg-secondary/30 dark:bg-white/5 border border-border/50 dark:border-white/5 hover:border-primary/30 transition-colors">
      <CheckCircleIcon className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" />
      <span className="text-xs md:text-sm font-medium text-foreground dark:text-slate-300">{text}</span>
    </div>
  );
}

function CheckCircleIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function DataTable({ headers, rows }: { headers: string[], rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto w-full mb-6 border border-border/50 dark:border-white/10 rounded-xl bg-background/50 dark:bg-black/20">
      <table className="w-full text-left text-sm md:text-base border-collapse">
        <thead>
          <tr className="bg-secondary/50 dark:bg-white/5 border-b border-border/50 dark:border-white/10">
            {headers.map((h, i) => <th key={i} className="p-3 md:p-4 font-bold text-foreground whitespace-nowrap">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50 dark:divide-white/10">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-secondary/20 dark:hover:bg-white/[0.02] transition-colors">
              {row.map((cell, j) => <td key={j} className="p-3 md:p-4 text-muted-foreground dark:text-slate-300 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ShareItem({ title, desc }: any) {
  return (
    <div className="p-4 md:p-5 rounded-2xl bg-secondary/30 dark:bg-black/40 border border-border/50 dark:border-white/5 hover:bg-secondary/50 dark:hover:bg-white/5 transition-colors">
      <h4 className="font-bold text-sm md:text-base text-foreground mb-1">{title}</h4>
      <p className="text-xs md:text-sm text-muted-foreground dark:text-slate-400">{desc}</p>
    </div>
  );
}