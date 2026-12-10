import type { CmsClientStoriesPage, CmsFooterLegalLink, CmsLegalPage, CmsSitemapPage } from "@/lib/cms/types";

/**
 * Default copy for the client stories, legal and sitemap pages.
 * Everything here is seeded into the CMS (see `src/lib/cms/defaults.ts`) and can be edited from /admin.
 *
 * Legal page copy comes from the client's Privacy Policy, T&C, Disclaimer and Copyright documents.
 * Section bodies are plain text: separate blocks with a blank line; inside a block a single line break is kept.
 * "- " starts a bullet, "### " a subheading, and **text** is bold. URLs and emails become links.
 */

/** The row of links at the very bottom of the footer. */
export const footerLegalLinks: CmsFooterLegalLink[] = [
  { label: "Client Stories", href: "/client-stories/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "T&C", href: "/terms-and-conditions/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Copyright", href: "/copyright/" },
  { label: "Sitemap", href: "/sitemap/" },
];

export const clientStoriesPage: CmsClientStoriesPage = {
  metaTitle: "Client Stories | Manifest Business Services Dubai",
  metaDescription:
    "Read what founders and business owners say about setting up their company in Dubai with Manifest Business Services.",
  heroEyebrow: "Client stories",
  heroTitle: "Founders who set up with Manifest",
  heroIntro:
    "From first consultation to trade licence, visas and bank account: here is what our clients say about working with us.",
  heroImage: "/images/home-handshake.jpg",
  heroImageAlt: "Two business partners shaking hands in a Dubai office",
  introEyebrow: "In their words",
  introTitle: "Real feedback from real clients",
  introText:
    "Every business we help is different, but the goal is the same: a company that is set up properly, on time and without surprises. These are reviews our clients left for us.",
  stories: [
    {
      name: "Abdul Nafaay",
      detail: "Google review",
      service: "Business setup",
      quote:
        "Outstanding service from start to finish! The team is highly professional, knowledgeable, and always ready to provide the right guidance. They made the entire business setup process smooth, transparent, and hassle-free.",
      rating: 5,
      image: "",
      imageAlt: "",
    },
    {
      name: "Aishwarya Kapoor",
      detail: "Google review · Local Guide",
      service: "Business setup",
      quote:
        "We had a wonderful experience with Manifest Services from start to finish. The entire team was professional, helpful, responsive, and made the whole process incredibly smooth and stress-free for us.",
      rating: 5,
      image: "",
      imageAlt: "",
    },
    {
      name: "Seejan Dulal",
      detail: "Google review",
      service: "Business setup",
      quote:
        "Really grateful to Manifest Business Services for making my business setup journey so much easier. Thank you for your support, guidance, and patience throughout the process. Truly appreciated!",
      rating: 5,
      image: "",
      imageAlt: "",
    },
  ],
  reviewsLabel: "Read all reviews on Google",
  reviewsUrl: "https://www.google.com/search?q=Manifest+Business+Services+Dubai+reviews",
  ctaTitle: "Ready to write your own success story?",
  ctaImage: "/images/dubai-skyline-dusk.jpg",
};

export const privacyPolicyPage: CmsLegalPage = {
  metaTitle: "Privacy Policy | Manifest Business Services",
  metaDescription:
    "How Manifest Business Services collects, uses and protects your personal data when you use our website and services.",
  heroEyebrow: "Legal",
  heroTitle: "Privacy Policy",
  heroIntro: "How we collect, use and protect your personal information.",
  heroImage: "/images/dubai-downtown-night.jpg",
  heroImageAlt: "Downtown Dubai at night",
  lastUpdated: "10 December 2026",
  intro: "",
  sections: [
    {
      heading: "1. Introduction",
      body: "Welcome to Manifest Business Services (\"Manifest Bizz\", \"Manifest\", \"we\", \"our\", or \"us\").\n\nAt Manifest Business Services, accessible through https://www.manifestbizz.com/, we respect your privacy and are committed to protecting your personal information.\n\nThis Privacy Policy explains how we collect, use, store, process, and protect your personal information when you visit our website, contact us, submit an enquiry, request a consultation, or use our business setup and related services.\n\nOur services include company formation, business setup in Dubai and the UAE, PRO services, visa assistance, accounting and bookkeeping, banking assistance, attestation, and document translation.\n\nBy accessing or using our website and services, you acknowledge that you have read and understood this Privacy Policy."
    },
    {
      heading: "2. Information We Collect",
      body: "We may collect different types of personal and business information depending on how you interact with our website and services.\n\n### A. Personal Information\n\nWhen you contact us, submit an enquiry, or request a consultation, we may collect:\n\n- Full name\n- Email address\n- Phone number and WhatsApp number\n- Country of residence\n- Nationality, where relevant to a requested service\n- Business name and professional details\n- Any other information you voluntarily provide through our website or communication channels.\n\n### B. Business and Service-Related Information\n\nIf you request company formation, visa assistance, PRO services, banking assistance, or other business-related services, we may collect information such as:\n\n- Proposed company name and business activities\n- Preferred business jurisdiction (Mainland, Free Zone, or Offshore)\n- Business ownership and shareholder details\n- Trade licence and registration information\n- Passport and identification details, where required\n- Visa and immigration-related information\n- Business documentation and supporting records\n- Financial and accounting information, where required for our services.\n\nWe only request information that is reasonably necessary for providing the requested services or fulfilling applicable legal obligations.\n\n### C. Technical and Website Usage Information\n\nWhen you visit our website, certain technical information may be collected automatically, including:\n\n- IP address\n- Browser type and version\n- Device type and operating system\n- Website pages visited\n- Date and time of website visits\n- Referral website or source\n- Website navigation and interaction information\n- Cookies and similar tracking technologies.\n\nThis information helps us understand website performance, improve user experience, and maintain website security.\n\n### D. Communication Information\n\nWe may collect and retain information you share with us through:\n\n- Website contact and consultation forms\n- Email communications\n- WhatsApp messages\n- Telephone conversations\n- Live chat or other communication channels."
    },
    {
      heading: "3. How We Use Your Information",
      body: "We collect and process personal information for legitimate business purposes, including:\n\n- To respond to enquiries and consultation requests.\n- To provide company formation and business setup services in Dubai and the UAE.\n- To assist with trade licences, visa applications, PRO services, and government-related procedures.\n- To provide accounting, bookkeeping, banking assistance, attestation, and translation services.\n- To prepare quotations, proposals, applications, and service documentation.\n- To communicate updates regarding your requested services.\n- To verify information and complete necessary documentation.\n- To improve our website, services, and customer experience.\n- To send relevant business updates, offers, and promotional communications where permitted.\n- To prevent fraud, protect our business, and comply with applicable legal requirements.\n\nWe do not sell your personal information to third parties."
    },
    {
      heading: "4. Legal Basis for Processing Personal Information",
      body: "We process personal information based on one or more of the following grounds, as applicable:\n\n- **Consent:** When you voluntarily provide information or agree to receive certain communications.\n- **Service Requirements:** When processing is necessary to respond to your enquiry or provide requested services.\n- **Legal Obligations:** When information is required to comply with applicable UAE laws, regulations, or government requirements.\n- **Legitimate Interests:** When processing is reasonably necessary for business operations, service improvement, website security, and fraud prevention.\n\nWhere required by applicable law, we will obtain your consent before processing personal information for specific purposes."
    },
    {
      heading: "5. Sharing and Disclosure of Information",
      body: "Manifest Business Services does not sell, rent, or trade your personal information.\n\nHowever, we may share relevant information with trusted third parties when necessary to provide our services or fulfil legal obligations.\n\nThese may include:\n\n### A. Government Authorities and Regulatory Bodies\n\nWe may share relevant documents and personal information with UAE government departments, immigration authorities, licensing authorities, and other regulatory bodies when required for company formation, visa processing, approvals, and related services.\n\n### B. Banks and Financial Institutions\n\nWhere you request banking assistance, relevant information may be shared with banks and financial institutions to facilitate account-opening procedures and related requirements.\n\n### C. Professional Service Providers\n\nWe may share information with authorised service providers, consultants, accountants, translators, legal professionals, and other business partners when necessary to deliver requested services.\n\n### D. Technology and Website Service Providers\n\nWe may use third-party providers for website hosting, analytics, communication tools, email services, security, and website maintenance.\n\nSuch providers may process information on our behalf, subject to appropriate confidentiality and data protection obligations.\n\n### E. Legal and Regulatory Requirements\n\nWe may disclose personal information when required by law, court orders, regulatory authorities, or to establish, exercise, or defend our legal rights.\n\nWe take reasonable steps to ensure that personal information shared with third parties is handled responsibly and only for legitimate purposes."
    },
    {
      heading: "6. International Data Transfers",
      body: "Manifest Business Services operates in Dubai, United Arab Emirates, and may work with service providers or business partners located in other countries.\n\nDepending on the services requested, your personal information may be transferred, accessed, or processed outside the UAE.\n\nWhere international transfers occur, we take appropriate steps to ensure that personal information receives protection in accordance with applicable data protection laws and regulations."
    },
    {
      heading: "7. Data Storage and Retention",
      body: "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected.\n\nThe retention period may depend on:\n\n- The nature of the information collected.\n- The type of service requested.\n- The duration of our business relationship.\n- Applicable legal, regulatory, accounting, and reporting requirements.\n- The need to resolve disputes or protect legal rights.\n\nWhen personal information is no longer required, we will take reasonable steps to securely delete, anonymise, or otherwise dispose of it, subject to applicable legal requirements."
    },
    {
      heading: "8. Data Security",
      body: "We take reasonable technical and organisational measures to protect your personal information against:\n\n- Unauthorised access\n- Accidental loss or destruction\n- Misuse or alteration\n- Unauthorised disclosure\n- Unlawful processing.\n\nAccess to personal information is limited to authorised employees, representatives, and service providers who require it for legitimate business purposes.\n\nAlthough we make reasonable efforts to protect your information, no method of electronic transmission or storage can be guaranteed to be completely secure.\n\nTherefore, we cannot guarantee absolute security of information transmitted through the internet."
    },
    {
      heading: "9. Cookies and Tracking Technologies",
      body: "Our website may use cookies and similar technologies to improve website functionality, analyse visitor behaviour, and enhance the browsing experience.\n\nCookies may help us:\n\n- Remember website preferences.\n- Understand how visitors use our website.\n- Analyse website traffic and performance.\n- Improve website navigation and functionality.\n- Support marketing and advertising activities, where enabled.\n\nYou can manage or disable cookies through your browser settings.\n\nPlease note that disabling certain cookies may affect some website features or functionality.\n\nWhere required by applicable law, we will obtain consent before using non-essential cookies or similar tracking technologies."
    },
    {
      heading: "10. Third-Party Websites and Services",
      body: "Our website may contain links to third-party websites, platforms, or services, including WhatsApp, social media platforms, financial institutions, and government websites.\n\nThese external websites operate independently and have their own privacy policies and terms of service.\n\nManifest Business Services does not control and is not responsible for the privacy practices, security, or content of third-party websites.\n\nWe recommend reviewing their respective privacy policies before sharing personal information with them."
    },
    {
      heading: "11. Your Privacy Rights",
      body: "Subject to applicable laws and regulations, you may have certain rights regarding your personal information.\n\nThese rights may include:\n\n- **Right to Access:** Request information about the personal data we hold about you.\n- **Right to Correction:** Request correction of inaccurate or incomplete personal information.\n- **Right to Deletion:** Request deletion of personal information where legally permissible.\n- **Right to Withdraw Consent:** Withdraw consent where processing is based on your consent.\n- **Right to Object:** Object to certain types of personal information processing, including direct marketing where applicable.\n- **Right to Restrict Processing:** Request restriction of processing in circumstances permitted by applicable law.\n- **Right to Lodge a Complaint:** Raise a complaint with the relevant data protection authority where applicable.\n\nTo exercise your rights, please contact us using the contact details provided in this Privacy Policy.\n\nWe may request additional information to verify your identity before processing your request.\n\nCertain information may need to be retained where required by law or necessary to fulfil contractual or regulatory obligations."
    },
    {
      heading: "12. Marketing Communications",
      body: "We may use your contact details to share relevant information about our services, business setup opportunities, updates, and promotional offers where permitted by applicable law.\n\nYou can opt out of marketing communications at any time by:\n\n- Following the unsubscribe instructions in our emails, where available.\n- Contacting us directly at info@manifestbizz.com.\n- Informing us that you no longer wish to receive promotional communications.\n\nPlease note that even if you opt out of marketing communications, we may still contact you regarding ongoing enquiries, requested services, transactions, or important administrative updates."
    },
    {
      heading: "13. Children's Privacy",
      body: "Our website and services are intended for individuals and businesses seeking professional business setup and related services.\n\nWe do not knowingly collect personal information directly from children through our website for independent marketing purposes.\n\nIf we become aware that personal information has been collected from a child without appropriate consent or legal authorisation, we will take reasonable steps to address the matter in accordance with applicable laws."
    },
    {
      heading: "14. Changes to This Privacy Policy",
      body: "Manifest Business Services reserves the right to update or modify this Privacy Policy from time to time to reflect changes in our services, business practices, technology, or applicable legal requirements.\n\nAny updates will be published on this page with a revised \"Last Updated\" date.\n\nWe encourage visitors and customers to review this page periodically to stay informed about how we handle personal information."
    },
    {
      heading: "15. Contact Us",
      body: "If you have questions, concerns, or requests regarding this Privacy Policy or the processing of your personal information, please contact us using the details below.\n\n**Manifest Business Services**\n\n**Website:** https://www.manifestbizz.com/\n**Email:** info@manifestbizz.com\n**Phone / WhatsApp:** +971 50 924 5196\n**Office Address:**\nFahidi Heights, 16th Floor, 1603\nSharaf DG Exit-4,\nDubai, United Arab Emirates.\n\nWe will make reasonable efforts to review and respond to privacy-related enquiries within a reasonable timeframe and in accordance with applicable laws."
    }
  ],
  ctaTitle: "Questions about your data?",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const termsPage: CmsLegalPage = {
  metaTitle: "Terms & Conditions | Manifest Business Services",
  metaDescription:
    "The terms and conditions that apply to using the Manifest Business Services website and engaging our business setup services in Dubai.",
  heroEyebrow: "Legal",
  heroTitle: "Terms & Conditions",
  heroIntro: "The terms that apply when you use our website or engage our services.",
  heroImage: "/images/dubai-marina.jpg",
  heroImageAlt: "Dubai Marina skyline",
  lastUpdated: "December 10, 2026",
  intro: "",
  sections: [
    {
      heading: "1. Introduction",
      body: "Welcome to Manifest Business Services (\"Manifest\", \"we\", \"our\", or \"us\").\n\nThese Terms & Conditions govern your access to and use of our website, https://www.manifestbizz.com/, and the services offered by Manifest Business Services.\n\nBy accessing our website, submitting an enquiry, requesting a consultation, or engaging our services, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.\n\nIf you do not agree with any part of these Terms & Conditions, please discontinue using our website and services."
    },
    {
      heading: "2. About Our Services",
      body: "Manifest Business Services provides business setup and corporate support solutions in Dubai and across the United Arab Emirates (UAE).\n\nOur services may include:\n\n- Dubai Mainland Company Formation\n- UAE Free Zone Company Formation\n- Business Licensing and Registration\n- Company Incorporation Assistance\n- PRO and Government Liaison Services\n- Visa and Immigration Assistance\n- Investor and Employment Visa Support\n- Accounting and Bookkeeping Services\n- Corporate Banking Assistance\n- Document Attestation and Translation\n- Business Advisory and Consultation\n- Other related corporate support services.\n\nThe availability, scope, pricing, and requirements of each service may vary depending on the selected jurisdiction, business activity, regulatory requirements, and individual client circumstances."
    },
    {
      heading: "3. Eligibility and User Responsibilities",
      body: "By using our website or engaging our services, you confirm that:\n\n- You are at least 18 years old or are legally authorised to act on behalf of an organisation.\n- The information you provide to us is accurate, complete, and up to date.\n- You have the legal authority to submit documents and information on behalf of yourself, your company, or another individual.\n- You will not use our website or services for unlawful, fraudulent, or prohibited activities.\n- You will comply with all applicable laws, regulations, and government requirements.\n\nYou are responsible for informing us promptly if any information or documentation previously provided becomes inaccurate or changes."
    },
    {
      heading: "4. Website Usage",
      body: "You may use our website for lawful purposes, including exploring our services, requesting information, and submitting business enquiries.\n\nYou agree not to:\n\n- Use the website for fraudulent or illegal activities.\n- Attempt to gain unauthorised access to our systems or servers.\n- Disrupt or interfere with website functionality or security.\n- Upload malicious software, viruses, or harmful content.\n- Copy, reproduce, or distribute website content without permission.\n- Use automated tools to collect website data without our prior authorisation.\n- Submit false, misleading, or unauthorised information through our forms.\n\nWe reserve the right to restrict or suspend access to our website where we reasonably believe these Terms & Conditions have been violated."
    },
    {
      heading: "5. Enquiries and Consultations",
      body: "Submitting an enquiry, contact form, or consultation request through our website does not automatically establish a contractual relationship between you and Manifest Business Services.\n\nOur team may contact you to understand your requirements, discuss suitable solutions, and provide relevant service information.\n\nAny quotation, proposal, or recommendation provided during an initial consultation is subject to the final scope of work, applicable requirements, and written confirmation.\n\nWe reserve the right to decline an enquiry or service request where appropriate, including where legal, regulatory, operational, or compliance requirements cannot be satisfied."
    },
    {
      heading: "6. Service Engagement and Agreements",
      body: "Certain services may require a separate service agreement, proposal, quotation, application form, or written confirmation.\n\nA formal service engagement will generally commence once:\n\n- The required service scope has been agreed upon.\n- Applicable fees and payment terms have been communicated.\n- Required documents and information have been received.\n- Any necessary agreement or authorisation has been completed.\n- The required initial payment has been received, where applicable.\n\nWhere a separate signed agreement or service-specific document exists, its provisions will govern the relevant engagement in the event of any inconsistency with these general Terms & Conditions, to the extent permitted by law."
    },
    {
      heading: "7. Pricing, Quotations and Payments",
      body: "All service fees, quotations, and pricing information are subject to the specific service requirements and applicable government or third-party charges.\n\n### 7.1 Service Pricing\n\nPrices may vary depending on:\n\n- Business activity and licensing requirements.\n- Mainland or free zone jurisdiction.\n- Number of shareholders and visa requirements.\n- Office or workspace requirements.\n- Government approvals and regulatory charges.\n- Additional documentation or administrative services.\n\n### 7.2 Quotations\n\nAny quotation provided by Manifest Business Services will be subject to its stated validity period and scope.\n\nAdditional costs may apply if the client changes the requested service, provides incomplete information, or requires additional services beyond the original quotation.\n\n### 7.3 Payments\n\nClients must make payments according to the agreed quotation, invoice, or service agreement.\n\nPayments may include consultancy fees, service charges, government fees, licensing fees, visa fees, and other applicable third-party expenses.\n\n### 7.4 Government and Third-Party Charges\n\nGovernment fees, regulatory charges, banking fees, and third-party costs may change without prior notice.\n\nWhere such charges are applicable, the client will be informed of relevant costs as part of the service process, where reasonably possible."
    },
    {
      heading: "8. Refunds and Cancellations",
      body: "Refunds and cancellations are subject to the specific service agreement, the stage of service delivery, and applicable laws.\n\n### 8.1 Client-Initiated Cancellation\n\nIf a client decides to cancel a service after work has commenced, any refund will be assessed based on:\n\n- Services already performed.\n- Administrative and processing costs incurred.\n- Government and third-party payments already made.\n- Non-refundable charges imposed by relevant authorities or service providers.\n- The applicable terms of the service agreement.\n\n### 8.2 Government and Third-Party Fees\n\nGovernment charges, application fees, processing fees, and other third-party payments may be non-refundable depending on the relevant authority's policies.\n\n### 8.3 Refund Processing\n\nWhere a refund is approved, it will be processed in accordance with the applicable agreement and payment provider requirements.\n\nAny applicable deductions or non-refundable costs will be communicated to the client.\n\n### 8.4 Service Delays or Rejections\n\nManifest Business Services cannot guarantee refunds for costs incurred where an application is delayed, rejected, or declined by a government authority, bank, or other independent third party, except where required by applicable law or expressly agreed in writing.\n\nNothing in this section limits any mandatory refund or consumer rights available under applicable law."
    },
    {
      heading: "9. Client Documents and Information",
      body: "Clients are responsible for providing accurate, authentic, complete, and valid documents required for their requested services.\n\nThis may include:\n\n- Passport copies and identification documents.\n- Proof of address.\n- Business and shareholder information.\n- Company formation documents.\n- Financial and banking records.\n- Photographs and supporting application documents.\n- Other documents required by the relevant authorities.\n\nManifest Business Services is not responsible for delays, rejections, penalties, or additional expenses resulting from false, incomplete, outdated, or misleading information provided by a client.\n\nWe reserve the right to request additional documentation where necessary for service processing or compliance purposes."
    },
    {
      heading: "10. Government Approvals and No Guarantee",
      body: "Company formation, business licensing, immigration, visa issuance, banking, and other regulatory services may be subject to approval by independent government authorities, financial institutions, free zone authorities, or other regulatory bodies.\n\nManifest Business Services provides professional assistance, coordination, and administrative support in relation to these processes.\n\nHowever, we do not guarantee:\n\n- Approval of any company registration or business licence.\n- Approval or issuance of any visa or immigration application.\n- Opening or approval of a corporate bank account.\n- Approval of any specific business activity.\n- A particular processing time or completion date.\n- Approval of any application by a government authority or third party.\n\nFinal decisions regarding approvals, licences, visas, and bank accounts remain with the relevant authorities or institutions."
    },
    {
      heading: "11. Processing Times and Delays",
      body: "Estimated processing times provided by our team are indicative only and may vary depending on:\n\n- Government processing requirements.\n- Regulatory approvals.\n- Document verification.\n- Application volume.\n- Public holidays and working days.\n- Banking and third-party procedures.\n- Changes in applicable regulations.\n\nWe will make reasonable efforts to coordinate and assist with the requested services. However, we are not responsible for delays caused by authorities, banks, external service providers, or circumstances beyond our reasonable control."
    },
    {
      heading: "12. Professional Advice and Information Disclaimer",
      body: "Information available on our website is provided for general informational and business guidance purposes.\n\nAlthough we make reasonable efforts to keep website content accurate and updated, we do not guarantee that all information is complete, current, or applicable to every individual business situation.\n\nInformation about company formation, taxation, licensing, visas, banking, and regulatory requirements may change.\n\nWebsite content should not be treated as a substitute for independent legal, tax, financial, or regulatory advice.\n\nClients should seek appropriate professional advice where necessary before making significant business or financial decisions."
    },
    {
      heading: "13. Intellectual Property Rights",
      body: "All content published on our website, including:\n\n- Text and written materials.\n- Logos and brand elements.\n- Graphics and images.\n- Website design and layout.\n- Videos and multimedia content.\n- Marketing materials.\n- Other original website content.\n\nis owned by or licensed to Manifest Business Services, unless otherwise stated.\n\nYou may access and use the content for personal and informational purposes.\n\nYou must not reproduce, copy, modify, republish, distribute, sell, or commercially exploit our website content without prior written permission.\n\nUnauthorised use of our intellectual property may result in appropriate legal action."
    },
    {
      heading: "14. Third-Party Websites and Services",
      body: "Our website may contain links to third-party websites, platforms, banks, government portals, or external service providers.\n\nThese links are provided for convenience and informational purposes.\n\nManifest Business Services does not control or accept responsibility for:\n\n- Third-party website content.\n- External privacy policies.\n- Third-party service availability.\n- Accuracy of external information.\n- Actions or decisions of external organisations.\n\nYour use of third-party websites and services is subject to their respective terms and conditions."
    },
    {
      heading: "15. Confidentiality and Data Protection",
      body: "We understand that clients may share confidential personal, financial, and business information while using our services.\n\nWe take reasonable measures to protect such information and handle it in accordance with our Privacy Policy and applicable data protection laws.\n\nFor further information about how we collect, use, store, and protect personal information, please review our Privacy Policy:\n\n**https://www.manifestbizz.com/privacy-policy/**\n\nClients are also responsible for ensuring that they are legally authorised to share any personal or business information submitted to us."
    },
    {
      heading: "16. Limitation of Liability",
      body: "To the maximum extent permitted by applicable law, Manifest Business Services shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from the use of our website or services.\n\nThis may include, where legally permissible:\n\n- Loss of business opportunities.\n- Loss of anticipated profits.\n- Business interruption.\n- Loss of data.\n- Delays caused by government authorities or third parties.\n- Rejection of applications by independent authorities or institutions.\n\nOur services are provided subject to the agreed scope of work and applicable service agreement.\n\nNothing in these Terms & Conditions excludes or limits liability that cannot legally be excluded or limited under applicable law, including liability arising from fraud, wilful misconduct, or other non-excludable obligations."
    },
    {
      heading: "17. Indemnification",
      body: "You agree, to the extent permitted by applicable law, to indemnify and hold Manifest Business Services, its employees, representatives, and authorised service providers harmless against claims, losses, damages, liabilities, and reasonable expenses arising from:\n\n- Your violation of these Terms & Conditions.\n- Submission of false, misleading, or fraudulent information.\n- Unlawful use of our website or services.\n- Infringement of third-party rights.\n- Your failure to comply with applicable laws and regulations.\n\nThis provision does not apply to the extent that a claim results from our own breach of applicable law or other liability that cannot legally be excluded."
    },
    {
      heading: "18. Suspension and Termination",
      body: "We reserve the right to suspend or terminate access to our website or discontinue a service engagement where:\n\n- These Terms & Conditions have been materially violated.\n- Fraudulent or unlawful activities are suspected.\n- Required documents or payments are not provided.\n- Continuing the service would violate applicable laws or regulations.\n- A relevant authority or regulatory requirement prevents us from proceeding.\n\nWhere reasonably possible, we will notify the client of the relevant circumstances and any applicable next steps.\n\nTermination of a service engagement will be subject to the relevant service agreement and applicable refund provisions."
    },
    {
      heading: "19. Force Majeure",
      body: "Manifest Business Services shall not be held responsible for failure or delay in performing its obligations where such failure or delay results from circumstances beyond its reasonable control.\n\nSuch circumstances may include:\n\n- Natural disasters.\n- Government restrictions or regulatory changes.\n- War, terrorism, or civil unrest.\n- Epidemics or public health emergencies.\n- Internet or telecommunications disruptions.\n- Cybersecurity incidents affecting external infrastructure.\n- Banking or payment system failures.\n- Strikes or transportation disruptions.\n- Other unforeseen events beyond reasonable control.\n\nWe will make reasonable efforts to minimise disruption and resume affected services when circumstances permit."
    },
    {
      heading: "20. Amendments to These Terms & Conditions",
      body: "Manifest Business Services reserves the right to update, modify, or revise these Terms & Conditions from time to time.\n\nChanges may be made to reflect updates in our services, website functionality, business practices, or applicable legal and regulatory requirements.\n\nThe revised version will be published on this page along with an updated \"Last Updated\" date.\n\nWe encourage users to review this page periodically."
    },
    {
      heading: "21. Governing Law and Jurisdiction",
      body: "These Terms & Conditions shall be governed by and interpreted in accordance with the applicable laws of the United Arab Emirates and the relevant laws and regulations applicable in Dubai, where legally appropriate.\n\nAny dispute arising from the use of our website or services shall be subject to the jurisdiction of the competent courts of Dubai, UAE, unless a different jurisdiction is mandatorily applicable under relevant law or agreed in a valid written service agreement."
    },
    {
      heading: "22. Severability",
      body: "If any provision of these Terms & Conditions is determined to be invalid, unlawful, or unenforceable by a competent authority, the remaining provisions shall continue to remain in effect to the extent permitted by applicable law."
    },
    {
      heading: "23. Entire Agreement",
      body: "These Terms & Conditions, together with our Privacy Policy and any applicable signed service agreement or written engagement terms, constitute the applicable terms governing your use of our website and services.\n\nWhere a separate written service agreement applies, its specific provisions will prevail over these general website terms in case of inconsistency, to the extent permitted by applicable law."
    },
    {
      heading: "24. Contact Information",
      body: "If you have any questions regarding these Terms & Conditions, our services, or any related matter, please contact us.\n\n**Manifest Business Services**\n\n**Website:** https://www.manifestbizz.com/\n**Email:** info@manifestbizz.com\n**Phone / WhatsApp:** +971 50 924 5196\n**Office Address:**\nFahidi Heights, 16th Floor, 1603,\nSharaf D G Exit-4,\nDubai, United Arab Emirates.\n\nWe will make reasonable efforts to respond to enquiries and concerns within an appropriate timeframe."
    }
  ],
  ctaTitle: "Have a question before you start?",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const disclaimerPage: CmsLegalPage = {
  metaTitle: "Disclaimer | Manifest Business Services",
  metaDescription:
    "Important information about the content on the Manifest Business Services website, including costs, timelines and regulatory changes.",
  heroEyebrow: "Legal",
  heroTitle: "Disclaimer",
  heroIntro: "Important information about the content on this website.",
  heroImage: "/images/dubai-skyline-day.jpg",
  heroImageAlt: "Dubai skyline during the day",
  lastUpdated: "December 10, 2026",
  intro: "",
  sections: [
    {
      heading: "1. General Disclaimer",
      body: "The information provided on the Manifest Business Services website (\"Manifest\", \"we\", \"our\", or \"us\") is intended for general informational, educational, and business guidance purposes only.\n\nWhile we make reasonable efforts to ensure that the information published on our website is accurate, relevant, and up to date, we do not guarantee its completeness, accuracy, reliability, or suitability for every individual situation.\n\nBy accessing and using this website, you acknowledge that you understand and agree to the terms of this Disclaimer."
    },
    {
      heading: "2. Business Setup and Company Formation Disclaimer",
      body: "Manifest Business Services provides business setup and corporate support services in Dubai and across the United Arab Emirates (UAE).\n\nOur services include:\n\n- Dubai Mainland Company Formation\n- UAE Free Zone Company Formation\n- Offshore Company Formation\n- Business Licensing and Registration\n- Company Incorporation Assistance\n- PRO and Government Liaison Services\n- Visa and Immigration Assistance\n- Accounting and Bookkeeping\n- VAT and Corporate Tax Support\n- Corporate Banking Assistance\n- Document Attestation and Translation\n\nInformation regarding these services is provided for general guidance and should not be considered a guarantee of any particular business outcome.\n\nThe requirements, procedures, costs, eligibility criteria, and approval processes may vary depending on the business activity, jurisdiction, company structure, and applicable government regulations.\n\nClients should obtain a personalised consultation and written quotation before making business setup decisions."
    },
    {
      heading: "3. No Guarantee of Government Approvals",
      body: "Company registration, trade licence issuance, visa applications, immigration procedures, and other regulatory approvals are subject to the decisions of relevant UAE government authorities, free zone authorities, and regulatory bodies.\n\nAlthough Manifest Business Services provides assistance and coordination throughout the process, we cannot guarantee:\n\n- Approval of company registration applications.\n- Issuance or renewal of trade licences.\n- Approval of investor, employment, family, or Golden Visa applications.\n- Approval of business activities or permits.\n- A specific processing or completion timeline.\n- Approval of applications submitted to government departments.\n\nAll final decisions remain with the relevant government authorities and regulatory organisations."
    },
    {
      heading: "4. Visa and Immigration Disclaimer",
      body: "Information published on our website regarding UAE visas, immigration, residency permits, Emirates ID, and Golden Visa services is provided for general informational purposes.\n\nVisa eligibility, documentation requirements, application procedures, processing times, and approval decisions are determined by the relevant UAE immigration authorities.\n\nEligibility criteria and immigration regulations may change without prior notice.\n\nManifest Business Services does not guarantee visa approval, issuance, renewal, or any particular immigration outcome.\n\nApplicants are responsible for providing accurate information and authentic documents throughout the application process."
    },
    {
      heading: "5. Banking and Financial Services Disclaimer",
      body: "Manifest Business Services may provide corporate banking assistance, documentation support, and introductions to relevant banking institutions.\n\nHowever, we are not a bank, financial institution, or banking authority.\n\nOpening a corporate or personal bank account is subject to the independent policies, compliance checks, eligibility requirements, and approval procedures of the respective financial institution.\n\nWe do not guarantee:\n\n- Corporate or personal bank account approval.\n- Approval of any specific banking application.\n- A particular account opening timeline.\n- Credit facilities, loans, or financing approvals.\n- Availability of specific banking products or services.\n\nAll banking decisions are made independently by the relevant financial institution."
    },
    {
      heading: "6. Accounting, VAT and Corporate Tax Disclaimer",
      body: "Information regarding accounting, bookkeeping, VAT, corporate tax, and financial compliance is provided for general business guidance.\n\nTax obligations and compliance requirements depend on the nature of the business, financial transactions, applicable thresholds, company structure, and relevant UAE tax regulations.\n\nAlthough we may provide accounting, bookkeeping, VAT registration, and corporate tax support, information on our website should not be considered a substitute for professional tax, legal, or financial advice.\n\nClients should seek appropriate professional guidance regarding their individual tax obligations and compliance responsibilities.\n\nTax laws and regulatory requirements may change, and users should verify the latest requirements with the relevant authorities or qualified professionals."
    },
    {
      heading: "7. Pricing, Packages and Cost Estimates",
      body: "Prices, packages, promotional offers, and service estimates displayed on our website are provided for informational purposes and may be subject to specific terms and conditions.\n\nThe final cost of a business setup or corporate service may depend on:\n\n- Business activity and licence category.\n- Mainland, free zone, or offshore jurisdiction.\n- Number of shareholders and visa requirements.\n- Office or workspace requirements.\n- Government and regulatory charges.\n- Additional approvals and documentation.\n- Third-party service fees.\n\nDisplayed prices may not include every applicable government charge, tax, renewal fee, or additional service expense unless specifically stated.\n\nA final itemised quotation will be provided based on the client's actual requirements.\n\nManifest Business Services reserves the right to update service pricing and promotional offers where necessary."
    },
    {
      heading: "8. Processing Times and Service Delivery",
      body: "Any processing times, estimated completion dates, or service timelines mentioned on our website or communicated by our team are indicative estimates only.\n\nActual processing times may vary due to:\n\n- Government authority procedures.\n- Application volume and workload.\n- Document verification requirements.\n- Regulatory approvals.\n- Public holidays and working days.\n- Banking and third-party procedures.\n- Changes in applicable laws or regulations.\n\nWe make reasonable efforts to coordinate services efficiently but cannot guarantee completion within a specific timeframe."
    },
    {
      heading: "9. No Legal, Financial or Professional Advice",
      body: "Content published on this website should not be interpreted as formal legal, financial, investment, accounting, tax, or regulatory advice.\n\nOur website may contain information about company structures, licensing options, business jurisdictions, tax requirements, visas, and regulatory procedures.\n\nSuch information is intended to help visitors understand general business setup considerations.\n\nEvery business situation is different. Users should consult appropriately qualified legal, financial, tax, or other professional advisers before making decisions that may affect their business, finances, or legal obligations."
    },
    {
      heading: "10. Accuracy of Website Information",
      body: "We make reasonable efforts to maintain accurate and updated information on our website.\n\nHowever, we do not warrant that all website content is always:\n\n- Complete and accurate.\n- Free from errors or omissions.\n- Updated in real time.\n- Applicable to every business or individual.\n- Available without interruptions.\n\nInformation may be modified, updated, or removed at any time without prior notice.\n\nUsers are encouraged to contact our team to verify important information before relying on it."
    },
    {
      heading: "11. Third-Party Websites and External Links",
      body: "Our website may include links to third-party websites, government portals, financial institutions, service providers, and other external resources.\n\nThese links are provided for convenience and informational purposes.\n\nManifest Business Services does not own, control, or manage all external websites and is not responsible for:\n\n- Their content or accuracy.\n- Their privacy policies.\n- Their security practices.\n- Their availability.\n- Their services, products, or business decisions.\n\nVisiting third-party websites is at your own discretion and subject to their respective terms and conditions."
    },
    {
      heading: "12. Testimonials, Reviews and Client Experiences",
      body: "Our website may display client testimonials, reviews, ratings, and success stories to provide visitors with an understanding of customer experiences.\n\nThese testimonials reflect individual experiences and opinions.\n\nResults and experiences may vary depending on individual circumstances, business requirements, documentation, and regulatory decisions.\n\nTestimonials should not be interpreted as a promise, guarantee, or assurance that every client will achieve the same results.\n\nWhere third-party review platforms are referenced, their content and ratings are subject to the respective platform's policies."
    },
    {
      heading: "13. Limitation of Liability",
      body: "To the maximum extent permitted by applicable law, Manifest Business Services shall not be responsible for any direct or indirect loss, damage, expense, or inconvenience arising from:\n\n- Reliance on information published on this website.\n- Errors, omissions, or outdated information.\n- Government application delays or rejections.\n- Visa or immigration application outcomes.\n- Banking application decisions.\n- Changes in government policies or regulations.\n- Third-party services or external website content.\n- Temporary website interruptions or technical issues.\n\nUsers are responsible for independently verifying information and obtaining appropriate professional advice before making important business or financial decisions.\n\nNothing in this Disclaimer excludes or limits liability that cannot legally be excluded under applicable law."
    },
    {
      heading: "14. Intellectual Property Disclaimer",
      body: "Unless otherwise stated, the text, graphics, website design, branding, images, logos, and other materials published on this website are owned by or licensed to Manifest Business Services.\n\nUnauthorised reproduction, distribution, modification, or commercial use of our website content is prohibited without prior written permission.\n\nThird-party names, trademarks, logos, and references appearing on our website remain the property of their respective owners.\n\nTheir appearance does not necessarily imply an endorsement, partnership, or official affiliation unless expressly stated."
    },
    {
      heading: "15. Website Security and Availability",
      body: "We make reasonable efforts to maintain the security, accessibility, and functionality of our website.\n\nHowever, we do not guarantee uninterrupted access or that the website will always be free from technical errors, malware, security vulnerabilities, or service interruptions.\n\nUsers are responsible for maintaining appropriate security measures on their own devices and networks when accessing our website."
    },
    {
      heading: "16. Changes to This Disclaimer",
      body: "Manifest Business Services reserves the right to update, modify, or revise this Disclaimer at any time.\n\nChanges may be made to reflect updates in our business operations, website content, services, or applicable laws and regulations.\n\nAny revisions will be published on this page with an updated \"Last Updated\" date.\n\nWe encourage visitors to review this page periodically."
    },
    {
      heading: "17. Contact Information",
      body: "If you have any questions or concerns regarding this Disclaimer or the information published on our website, please contact us.\n\n**Manifest Business Services**\n\n**Website:** https://www.manifestbizz.com/\n**Email:** info@manifestbizz.com\n**Phone / WhatsApp:** +971 50 924 5196\n**Office Address:**\nFahidi Heights, 16th Floor, 1603,\nSharaf D G Exit-4,\nDubai, United Arab Emirates.\n\nOur team will make reasonable efforts to respond to your queries and provide appropriate clarification."
    }
  ],
  ctaTitle: "Get advice for your exact situation",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const copyrightPage: CmsLegalPage = {
  metaTitle: "Copyright | Manifest Business Services",
  metaDescription: "Copyright and intellectual property notice for the Manifest Business Services website.",
  heroEyebrow: "Legal",
  heroTitle: "Copyright",
  heroIntro: "Ownership and permitted use of the content on this website.",
  heroImage: "/images/dubai-aerial-night.jpg",
  heroImageAlt: "Aerial view of Dubai at night",
  lastUpdated: "December 10, 2026",
  intro: "",
  sections: [
    {
      heading: "Introduction",
      body: "All content published on the Manifest Business Services website (https://www.manifestbizz.com/) is protected by applicable copyright, intellectual property, and other relevant laws.\n\nUnless otherwise stated, all website materials, including text, articles, graphics, images, photographs, videos, logos, icons, designs, layouts, and other digital content, are owned by or licensed to Manifest Business Services.\n\nReproducing, copying, modifying, distributing, republishing, or using any content from this website in any format without our prior written permission is strictly prohibited.\n\nWe welcome users to learn about Manifest Business Services, explore our business setup solutions, and share links to our website. If you wish to reference our content, we encourage you to provide appropriate credit to Manifest Business Services along with a link to the original page."
    },
    {
      heading: "Copyright Ownership",
      body: "Manifest Business Services retains all applicable rights to the original content and materials published on its website, including:\n\n- Website text, articles, blogs, and written content.\n- Company descriptions and service information.\n- Original photographs, graphics, and illustrations.\n- Website design, structure, and visual elements.\n- Brand identity, logos, and marketing materials.\n- Videos, presentations, and other multimedia content.\n- Other original creative and digital materials.\n\nThese materials may not be reproduced, republished, or commercially exploited without prior written authorisation from Manifest Business Services."
    },
    {
      heading: "Permitted Use of Website Content",
      body: "Visitors may access and use our website content for personal, informational, and non-commercial purposes.\n\nYou may also share links to our website or individual pages, provided that:\n\n- Manifest Business Services is appropriately credited as the source.\n- The original content is not misrepresented or presented misleadingly.\n- The content is not modified in a way that changes its original meaning.\n- Sharing does not imply an unauthorised partnership, endorsement, or affiliation with Manifest Business Services.\n\nAny commercial use, republication, redistribution, or reproduction of our original content requires prior written permission."
    },
    {
      heading: "Prohibited Use",
      body: "Without our prior written consent, you must not:\n\n- Copy or reproduce website content in full or in substantial part.\n- Republish our articles, blogs, or service descriptions on other websites.\n- Download and commercially use our original images, graphics, or videos.\n- Modify, distribute, or sell our copyrighted materials.\n- Use our branding, logos, or other intellectual property without authorisation.\n- Present our original content as your own work.\n- Use our website materials in advertisements, promotional campaigns, or commercial publications without permission.\n- Remove copyright notices, ownership statements, or attribution information.\n\nUnauthorised use of copyrighted materials may result in appropriate legal action under applicable laws."
    },
    {
      heading: "Blog Content and Articles",
      body: "Articles, guides, business insights, and other informational materials published on the Manifest Business Services website are intended to educate readers about company formation, business setup in Dubai, UAE licensing, PRO services, visas, banking, accounting, and related business topics.\n\nThese materials are protected by copyright unless otherwise indicated.\n\nYou may share links to our blog articles for reference purposes. However, copying or republishing complete articles or substantial portions of our content without written permission is not permitted."
    },
    {
      heading: "Images, Logos and Third-Party Materials",
      body: "Certain images, graphics, trademarks, logos, icons, or other materials appearing on our website may belong to third parties or be used under appropriate licences or permissions.\n\nAll third-party intellectual property remains the property of its respective owner.\n\nThe appearance of third-party names, logos, or trademarks on our website does not necessarily indicate any ownership, partnership, sponsorship, or endorsement by Manifest Business Services.\n\nIf you believe any material on our website infringes your copyright or intellectual property rights, please contact us with the relevant details so that we can review the matter."
    },
    {
      heading: "Copyright Infringement and Reporting",
      body: "Manifest Business Services respects the intellectual property rights of others and expects website visitors and content users to do the same.\n\nIf you believe that any content published on our website infringes your copyright, please submit a written notification containing:\n\n- Your full name and contact information.\n- A description of the copyrighted work.\n- The exact URL or location of the material in question.\n- An explanation of the alleged infringement.\n- Evidence of your ownership or authority to represent the copyright owner.\n- Any additional information that may help us investigate the complaint.\n\nWe will review legitimate complaints and take appropriate action where necessary, which may include removing or restricting access to the disputed material."
    },
    {
      heading: "Requesting Permission to Use Our Content",
      body: "If you would like to reproduce, republish, distribute, or commercially use any content, images, articles, or other materials from our website, please obtain written permission from Manifest Business Services before using them.\n\nPermission requests should include:\n\n- The content or material you wish to use.\n- The intended purpose of the use.\n- The website, publication, or platform where it will appear.\n- The proposed attribution or credit details.\n\nWe reserve the right to approve or decline permission requests at our discretion, subject to applicable laws."
    },
    {
      heading: "Changes to This Copyright Policy",
      body: "Manifest Business Services reserves the right to update, modify, or revise this Copyright Policy at any time.\n\nAny changes will be published on this page along with the updated revision date.\n\nWe encourage visitors to review this page periodically to remain informed about our intellectual property policies."
    },
    {
      heading: "Contact Us",
      body: "For copyright-related enquiries, permission requests, or reports of potential intellectual property infringement, please contact us:\n\n**Manifest Business Services**\n\n**Website:** https://www.manifestbizz.com/\n**Email:** info@manifestbizz.com\n**Phone / WhatsApp:** +971 50 924 5196\n**Office Address:**\nFahidi Heights, 16th Floor, 1603,\nSharaf D G Exit-4,\nDubai, United Arab Emirates.\n\nPlease use the subject line **\"Copyright Enquiry\"** when contacting us about copyright matters."
    }
  ],
  ctaTitle: "Want to work with us?",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const sitemapPage: CmsSitemapPage = {
  metaTitle: "Sitemap | Manifest Business Services",
  metaDescription: "Find every page on the Manifest Business Services website in one place.",
  heroEyebrow: "Sitemap",
  heroTitle: "Find your way around",
  heroIntro: "Every page on our website, in one place.",
  heroImage: "/images/dubai-skyline-dusk.jpg",
  heroImageAlt: "Dubai skyline at dusk",
  groups: [
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about-manifest-business-setup-experts/" },
        { label: "Client Stories", href: "/client-stories/" },
        { label: "FAQs", href: "/faqs/" },
        { label: "Contact", href: "/contact-us/" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "All services", href: "/services/" },
        { label: "Company formation", href: "/services/company-formation-in-dubai-experts/" },
        { label: "PRO services", href: "/services/pro-services-dubai/" },
        { label: "Visa services", href: "/services/visa-services-dubai/" },
        { label: "Banking assistance", href: "/banking/" },
        { label: "Accounting & bookkeeping", href: "/services/accounting-bookkeeping/" },
        { label: "Attestation & translation", href: "/services/attestation-translation-dubai/" },
      ],
    },
    {
      title: "Business setup",
      links: [
        { label: "Dubai Mainland", href: "/dubai-mainland/" },
        { label: "Dubai Free Zone", href: "/dubai-free-zone-business-setup/" },
        { label: "Offshore company formation", href: "/dubai-offshore-company-formation/" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy/" },
        { label: "Terms & Conditions", href: "/terms-and-conditions/" },
        { label: "Disclaimer", href: "/disclaimer/" },
        { label: "Copyright", href: "/copyright/" },
      ],
    },
  ],
  blogTitle: "Insights & guides",
  formTitle: "Get your free setup plan",
};
