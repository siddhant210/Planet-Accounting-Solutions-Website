// The policy pages: /terms, /refund and /privacy. The wording is the company's own.
// body: a string is a paragraph, a list is bullet points, and ["Label", "text"] is a bullet with a bold label.
export const LEGAL_DATE = "2026-12-31"; // change when a policy is edited

export const legal = [
  {
    slug: "terms",
    title: "Terms of Service",
    seoTitle: "Terms of Service | Planet Accounting Solutions",
    seoDescription: "Terms for Tally licences, cloud, AMC, training, customisation and support from Planet Accounting Solutions, Airoli, Navi Mumbai.",
    updated: LEGAL_DATE,
    sections: [
      { type: "legal", body: [
        "These Terms of Service (\"Terms\") govern your access to and use of products, cloud services, customisations, and technical support provided by Planet Accounting Solutions, located at R-181, Sector 4, Airoli, Navi Mumbai, Maharashtra 400708 (\"Company,\" \"we,\" or \"us\").",
      ] },
      { type: "legal", heading: "1. Scope of Services", body: [
        "We provide TallyPrime software licences, TSS renewals, cloud hosting solutions, customisations, third-party integrations, training, data recovery, and Annual Maintenance Contracts (AMC) strictly in accordance with the written quotation, invoice, or Scope of Work (SOW) accepted by the Client.",
      ] },
      { type: "legal", heading: "2. Client Responsibilities & Data Processor Terms", body: [
        [
          ["Data Ownership & Accuracy", "You retain full ownership of all accounting, financial, and personal data entered into your Tally or cloud environment. You warrant that you have lawful authority and required consents under the DPDP Act, 2023 to share any personal data with us for hosting, migration, or troubleshooting."],
          ["Backups", "Unless explicitly covered under a managed cloud backup plan in writing, you are responsible for maintaining regular local and off-site backups of your Tally data before requesting remote support, upgrades, or customisation deployment."],
          ["Credentials", "You agree to safeguard your Tally.NET IDs, cloud login credentials, and admin passwords, and to change temporary passwords immediately after a remote support session concludes."],
        ],
      ] },
      { type: "legal", heading: "3. Data Processing Obligations (DPA Terms)", body: [
        "When processing Client data on your behalf, Planet Accounting Solutions agrees to:",
        [
          "Process data solely on your documented instructions to deliver the contracted service.",
          "Ensure personnel handling Client data are bound by strict confidentiality obligations.",
          "Implement reasonable security safeguards against unauthorised access or loss.",
          "Notify you without undue delay upon becoming aware of any confirmed security breach affecting your hosted data.",
        ],
      ] },
      { type: "legal", heading: "4. Support Hours & Service Levels", body: [
        [
          "Standard technical support is provided during business hours (Monday to Friday, 10:00 AM – 6:00 PM IST; Saturday, 10:00 AM – 3:30 PM IST, excluding public holidays) via phone, remote desktop tools, and on-site visits where contracted.",
          "Response times depend on issue severity and whether you hold an active AMC or per-incident support arrangement.",
        ],
      ] },
      { type: "legal", heading: "5. Intellectual Property", body: [
        [
          ["Third-Party Software", "TallyPrime and related trademarks remain the intellectual property of Tally Solutions Pvt. Ltd., governed by their End User License Agreement (EULA)."],
          ["Custom Solutions", "Unless agreed otherwise in writing, source code, TDL files, and frameworks developed by Planet Accounting Solutions remain our intellectual property, and we grant you a non-exclusive, non-transferable licence to use the compiled solution for your internal business operations."],
        ],
      ] },
      { type: "legal", heading: "6. Limitation of Liability", body: [
        [
          "To the maximum extent permitted by Indian law, Planet Accounting Solutions shall not be liable for indirect, incidental, or consequential damages, including loss of profits, business interruption, or data loss resulting from hardware failure, internet outages, third-party cloud downtime, or failure to maintain backups.",
          "Our total aggregate liability arising out of any claim shall not exceed the total fees paid by you for the specific service giving rise to the claim during the preceding three (3) months.",
        ],
      ] },
      { type: "legal", heading: "7. Governing Law & Jurisdiction", body: [
        "These Terms are governed by the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts in Navi Mumbai / Thane, Maharashtra.",
      ] },
    ],
  },
  {
    slug: "refund",
    title: "Refund & Cancellation Policy",
    seoTitle: "Refund & Cancellation Policy | Planet Accounting Solutions",
    seoDescription: "Payment terms, non-refundable items, cancellations and refund timelines for Tally licences, cloud, AMC and customisation from Planet Accounting Solutions.",
    updated: LEGAL_DATE,
    sections: [
      { type: "legal", body: [
        "This Refund & Cancellation Policy governs purchases of software licences, subscriptions, cloud services, customisations, and support engagements from Planet Accounting Solutions, Airoli, Navi Mumbai.",
      ] },
      { type: "legal", heading: "1. Payment Terms", body: [
        [
          ["Advance Payment", "Software licences, TSS renewals, cloud subscriptions, and custom development tasks are initiated only upon receipt of 100% advance payment (or the agreed milestone advance specified in the written quotation)."],
          ["Taxes", "All fees are exclusive of applicable GST unless stated otherwise on the quotation or invoice."],
        ],
      ] },
      { type: "legal", heading: "2. Non-Refundable Items", body: [
        "Once processed, activated, or initiated, the following are strictly non-refundable:",
        [
          ["Software Licences & Renewals", "New TallyPrime licences (Single-User/Multi-User/Server), Tally Software Services (TSS) renewals, and third-party add-on licences once the serial number or activation key is generated or mapped to your account."],
          ["Consultation & Discovery Advances", "Any advance paid toward requirement gathering, process documentation, or scoping is treated as a consultation fee for engagement time spent and is non-refundable."],
          ["Completed Services", "On-site visits, training sessions, data recovery attempts, and support hours already delivered."],
        ],
      ] },
      { type: "legal", heading: "3. Customisation & Development Services", body: [
        [
          "Fees for Tally customisation, API integration, and software development are billed based on agreed consultation and engineering hours outlined in the approved Scope of Work (SOW).",
          "A full or partial refund applies only if Planet Accounting Solutions is unable to allocate the proposed engineering time or initiate work within the committed timeline—not for changes in client requirements after SOW sign-off.",
        ],
      ] },
      { type: "legal", heading: "4. Cloud Services & Annual Maintenance Contracts (AMC)", body: [
        [
          ["Cloud Hosting", "Monthly or annual cloud subscriptions (such as TallyPrime Cloud Access) may be cancelled prior to the next billing cycle by notifying us in writing at least 7 days before the renewal date. Partial-month refunds are not issued for mid-cycle cancellations."],
          ["AMC", "Annual Maintenance Contracts are non-refundable once active, though unutilised periods may be transferred to another Tally serial number owned by the same legal entity upon written request."],
        ],
      ] },
      { type: "legal", heading: "5. Duplicate Payments & Refund Processing", body: [
        [
          "In the event of a verified duplicate payment or billing error, the excess amount will be refunded to the original payment method within 7 to 10 business days of written confirmation.",
          "To request a cancellation or billing review, email erp@planetsol.co.in or tally.support@planetsol.co.in with your invoice number and payment reference.",
        ],
      ] },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | Planet Accounting Solutions",
    seoDescription: "What personal data Planet Accounting Solutions collects, why we use it, how we protect it and your rights under the DPDP Act, 2023.",
    updated: LEGAL_DATE,
    sections: [
      { type: "legal", body: [
        "Planet Accounting Solutions (\"we,\" \"us,\" or \"our\"), located at R-181, Ground Floor, Sector 4, Airoli, Navi Mumbai, Maharashtra 400708, India, is committed to safeguarding your personal and business data in compliance with the Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable Indian IT laws.",
      ] },
      { type: "legal", heading: "1. Dual Role: Data Fiduciary vs. Data Processor", body: [
        [
          ["As a Data Fiduciary", "When you visit our website, request a quote, purchase Tally licences, subscribe to AMC/training, or communicate with us, we determine the purpose and means of processing your contact and billing information."],
          ["As a Data Processor", "When you use our cloud hosting (e.g., TallyPrime Cloud Access), customisation, data recovery, or remote technical support services, you (the Client) act as the Data Fiduciary for the accounting, payroll, employee, and customer records stored in your software. We process such data strictly on your documented instructions and do not access, use, or disclose your business records except as required to deliver support or maintain infrastructure."],
        ],
      ] },
      { type: "legal", heading: "2. Personal Data We Collect", body: [
        [
          ["Identity & Contact Details", "Name, company name, designation, email address, phone/WhatsApp number, and office address."],
          ["Billing & Statutory Details", "GSTIN, PAN (where required for invoicing), and payment transaction references."],
          ["Technical & Support Data", "Tally Serial Number, system logs, error diagnostics, and files temporarily shared during remote troubleshooting or data recovery."],
        ],
      ] },
      { type: "legal", heading: "3. Purpose of Processing", body: [
        "We process personal data solely for lawful purposes, including:",
        [
          "Fulfilling orders for Tally licences, renewals (TSS), cloud hosting, and customisation services.",
          "Providing remote, online, and on-site technical support and training.",
          "Sending service updates, renewal reminders, and tax invoices.",
          "Complying with statutory, accounting, and regulatory obligations in India.",
        ],
      ] },
      { type: "legal", heading: "4. Data Security & Retention", body: [
        [
          ["Security Safeguards", "We implement reasonable technical and organisational security controls—including encrypted transit, role-based access restrictions, and secure cloud infrastructure—to prevent unauthorised access, disclosure, or data breaches."],
          ["Retention & Erasure", "As a Data Fiduciary, we retain your billing and account records only as long as necessary to fulfill service obligations or comply with Indian tax laws. As a Data Processor, upon termination of cloud or support services, client data is erased or returned in accordance with our service agreement."],
        ],
      ] },
      { type: "legal", heading: "5. Data Sharing & Sub-Processors", body: [
        "We do not sell or rent your personal data. We share necessary details only with trusted partners required to deliver your services (such as Tally Solutions Pvt. Ltd. for licence activation/TSS, authorised cloud infrastructure providers, and payment gateways) under strict confidentiality and security obligations.",
      ] },
      { type: "legal", heading: "6. Your Rights Under the DPDP Act, 2023", body: [
        "Where we act as a Data Fiduciary, you have the right to:",
        [
          "Access a summary of your personal data being processed by us.",
          "Request correction, completion, or updating of inaccurate personal data.",
          "Request erasure of personal data no longer required for the purpose collected (subject to statutory retention laws).",
          "Withdraw consent at any time where processing is based on consent.",
          "Nominate another individual to exercise your rights in the event of death or incapacity.",
        ],
      ] },
      { type: "legal", heading: "7. Grievance Redressal & Contact", body: [
        "For privacy inquiries, data rights requests, or grievances, please contact our designated representative:",
        [
          ["Email", "tally.support@planetsol.co.in / erp@planetsol.co.in"],
          ["Phone", "+91-9223300465 / +91-9004662559"],
          ["Address", "Planet Accounting Solutions, R-181, Sector 4, Airoli, Navi Mumbai – 400708"],
        ],
        "We aim to acknowledge and resolve grievances promptly within statutory timelines. If your concern remains unresolved, you may escalate the matter to the Data Protection Board of India.",
      ] },
    ],
  },
];
