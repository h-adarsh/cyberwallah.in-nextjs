import type { UncoveredGuide } from "./types";

export const HOW_UPI_WORKS: UncoveredGuide = {
  slug: "how-upi-works",
  title: "How Does UPI Securely Process a Payment?",
  shortTitle: "How UPI Works",
  seoTitle: "How Does UPI Securely Process a Payment? | Security Uncovered",
  seoDescription:
    "Trace a ₹250 UPI QR payment step by step—from your phone and PSP app through the NPCI switch to the merchant's bank—and learn how UPI PINs, device binding, and fraud defenses work.",
  directAnswer:
    "UPI (Unified Payments Interface) processes instant bank-to-bank payments by connecting your UPI app (Payer PSP) to the merchant's bank through NPCI's central switch, using SIM/device binding, encrypted channels, and your UPI PIN—which only authorizes outgoing payments, never incoming money.",
  category: "everyday-technology",
  difficulty: "Beginner",
  readTime: "6 min read",
  keywords: [
    "upi",
    "npci",
    "qr code",
    "upi pin",
    "psp",
    "payment security",
    "device binding",
    "collect request",
  ],
  realWorldScenario: {
    title: "Buying a ₹250 Coffee With a Counter QR Code",
    narrative:
      "You walk into a café, scan the merchant's printed QR code for ₹250, confirm the café's verified name on your screen, enter your 4- or 6-digit UPI PIN, and see 'Payment Successful' within seconds—without ever typing a 16-digit card number, CVV, or net-banking password.",
  },
  whatIsIt: {
    summary:
      "UPI is an instant real-time payment system developed by the National Payments Corporation of India (NPCI) that lets bank accounts transfer money using a simple virtual identifier (like name@bank) or QR code instead of exposing raw account numbers or card details.",
    analogyTitle: "Everyday Analogy",
    analogyBody:
      "Think of UPI like sending a sealed, tracked money order through a central postal clearinghouse (NPCI). Your app verifies your physical SIM and locked phone, wraps your PIN inside an encrypted envelope on your device, and asks your bank to move ₹250 to the merchant's bank—while the merchant only sees confirmation that ₹250 arrived.",
  },
  architectureDisclaimer:
    "Simplified conceptual flow for learning. Actual message routing varies by transaction type (QR scan, intent, collect request, UPI Lite) and PSP/bank architecture.",
  flowSteps: [
    {
      id: "upi-step-1",
      stepNumber: 1,
      actor: "Customer Phone & UPI App",
      shortActor: "You / App",
      title: "Scan QR & Verify Payee Name",
      shortSummary: "Read merchant VPA and verify the registered receiver name.",
      whatHappens:
        "Your UPI app decodes the QR payload (containing the merchant's Virtual Payment Address, optional ₹250 amount, and merchant metadata) and displays the verified account/business name before you proceed.",
      securityMechanism:
        "App-level device binding ties your UPI profile to your specific handset and registered SIM card, blocking someone on another phone from impersonating your account.",
      riskAtThisStep:
        "An attacker pastes a tampered sticker QR code over the café's real QR code, or sends a fake 'receive money' collect link.",
      defenseAtThisStep:
        "Always check the verified recipient name displayed on screen before typing your PIN, and remember: you NEVER enter a UPI PIN to receive money.",
      technicalNote: "upi://pay?pa=bluebean@bank&pn=BlueBeanCafe&am=250.00&cu=INR",
    },
    {
      id: "upi-step-2",
      stepNumber: 2,
      actor: "On-Device Credential Capture",
      shortActor: "UPI PIN",
      title: "Enter UPI PIN Securely",
      shortSummary: "Capture and encrypt the UPI PIN inside the trusted library.",
      whatHappens:
        "When you tap 'Pay ₹250', the app opens the secure NPCI Common Library screen so you can type your 4- or 6-digit UPI PIN.",
      securityMechanism:
        "The PIN is captured and encrypted on your device before leaving the phone, and the secure input screen blocks normal screenshot/screen-capture tools where supported by the OS.",
      riskAtThisStep:
        "Social-engineering callers trick victims into installing remote screen-sharing apps or malicious APKs disguised as 'customer support' or 'KYC updates.'",
      defenseAtThisStep:
        "Never install APKs from WhatsApp/SMS links and never share your screen while opening banking or UPI apps.",
      technicalNote: "On-device encrypted PIN block · screenshot-protected input",
    },
    {
      id: "upi-step-3",
      stepNumber: 3,
      actor: "Payer PSP & Remitter Bank",
      shortActor: "Payer Bank",
      title: "Validate Account, Limits & Risk",
      shortSummary: "Your PSP forwards the signed request to your bank.",
      whatHappens:
        "Your UPI app's Payment Service Provider (PSP) routes the encrypted transaction request over an encrypted channel to your issuing (remitter) bank.",
      securityMechanism:
        "Your bank verifies the encrypted PIN, checks account balance, enforces daily/per-transaction limits (and new-device cooling limits), and runs automated fraud/velocity checks.",
      riskAtThisStep:
        "If an attacker already compromised your SIM/device and guessed a weak PIN (like 1234 or birth year), automated checks are the last line of defense.",
      defenseAtThisStep:
        "Use a unique, non-guessable UPI PIN different from your phone unlock PIN, and enable biometric app lock.",
    },
    {
      id: "upi-step-4",
      stepNumber: 4,
      actor: "NPCI UPI Switch",
      shortActor: "NPCI Switch",
      title: "Resolve VPA & Route to Merchant Bank",
      shortSummary: "NPCI translates the VPA and routes between banks.",
      whatHappens:
        "NPCI's central switch resolves the merchant's Virtual Payment Address (VPA) to the actual destination bank/account and routes the debit/credit instructions between the two banks.",
      securityMechanism:
        "Authenticated, encrypted inter-bank messaging ensures the merchant never sees your bank account number, IFSC, or debit card details.",
      riskAtThisStep:
        "High-volume spoofing or replay attempts against payment APIs.",
      defenseAtThisStep:
        "Unique transaction reference IDs, timestamps, and bank-to-NPCI cryptographic message authentication prevent replay.",
      technicalNote: "NPCI central switch · VPA-to-account abstraction",
    },
    {
      id: "upi-step-5",
      stepNumber: 5,
      actor: "Beneficiary Bank & PSP",
      shortActor: "Merchant Bank",
      title: "Credit Merchant Account",
      shortSummary: "Merchant's bank credits ₹250 and confirms receipt.",
      whatHappens:
        "The café's bank credits ₹250 to the merchant's account and sends a signed confirmation response back through NPCI.",
      securityMechanism:
        "Atomic debit-and-credit settlement ensures money is not double-credited or silently lost mid-flight; failed legs trigger automated reversal.",
      riskAtThisStep:
        "Fake 'payment success' screenshot apps shown by dishonest buyers at busy shop counters.",
      defenseAtThisStep:
        "Merchants verify payments using their own PSP soundbox or merchant app notification—never a customer's phone screen.",
    },
    {
      id: "upi-step-6",
      stepNumber: 6,
      actor: "Customer & Merchant Apps",
      shortActor: "Status",
      title: "Confirm Status & Update Ledger",
      shortSummary: "Both sides receive a final transaction reference ID.",
      whatHappens:
        "Your UPI app displays 'Paid ₹250' with a unique Transaction ID (UTR), and the café's soundbox announces the incoming ₹250.",
      securityMechanism:
        "Immutable transaction logs and bank SMS/app alerts give both parties immediate proof and an audit trail if a dispute is needed.",
      riskAtThisStep:
        "Pending transactions during bank timeouts can confuse users into paying twice or falling for fake 'refund' support numbers found on search engines.",
      defenseAtThisStep:
        "Wait for the official in-app status update or use only the official bank/PSP in-app dispute option—never search-engine 'helpline' numbers.",
    },
  ],
  securityMechanisms: [
    {
      title: "Device & SIM Binding",
      detail:
        "UPI apps bind your account to your physical phone hardware and registered mobile SIM via an encrypted SMS verification flow, preventing remote web logins from random browsers.",
    },
    {
      title: "Two-Factor Authentication (Phone + UPI PIN)",
      detail:
        "Every outgoing payment requires both possession of your bound device/SIM and knowledge of your 4- or 6-digit UPI PIN.",
    },
    {
      title: "VPA Abstraction",
      detail:
        "Paying via a Virtual Payment Address (like cafe@okbank) hides your actual bank account number and IFSC from the other party.",
    },
    {
      title: "Encrypted Channels & Velocity Controls",
      detail:
        "Communication between PSPs, banks, and NPCI travels over encrypted channels with transaction limits, cooldown periods after SIM/device changes, and fraud scoring.",
    },
  ],
  attackSurface: [
    {
      title: "Collect-Request & 'Receive Money' PIN Scams",
      detail:
        "Scammers send a 'Collect Request' or fake refund QR and tell victims to enter their UPI PIN to 'claim' money—when entering a PIN actually authorizes an outgoing debit.",
    },
    {
      title: "Malicious APKs & Screen-Sharing Malware",
      detail:
        "Attackers send fake delivery, challan, or KYC APK files over messaging apps to read OTPs, abuse Accessibility permissions, or hijack the screen.",
    },
    {
      title: "Sticker / Overlaid QR Codes",
      detail:
        "A physical QR sticker pasted over a merchant's real standee silently redirects payments to an attacker's account if the buyer skips checking the payee name.",
    },
    {
      title: "SIM Swap & Weak PINs",
      detail:
        "If an attacker steals a phone or executes a SIM swap and the victim uses an obvious PIN (like 0000 or birth year), funds can be drained before limits trigger.",
    },
  ],
  realWorldScenarios: [
    {
      title: "The Fake Marketplace Buyer Refund",
      outcome:
        "A seller lists a used phone online; the 'buyer' sends a QR code claiming the seller must scan it and enter their UPI PIN to receive ₹15,000, debiting ₹15,000 instead.",
      prevention:
        "Receiving money via UPI NEVER requires scanning a QR code or entering your UPI PIN.",
    },
    {
      title: "Fake Traffic Challan / Bank KYC APK",
      outcome:
        "A victim installs a sideloaded APK from WhatsApp that steals SMS OTPs and abuses remote access to re-register UPI on an attacker-controlled session.",
      prevention:
        "Install banking/UPI apps only from official app stores and keep Android Play Protect / OS updates enabled.",
    },
  ],
  defenseMechanisms: [
    {
      title: "Golden Rule: PIN = Money Leaving",
      detail:
        "Only ever enter your UPI PIN when you intend to send money out of your bank account.",
    },
    {
      title: "Verify Recipient Name & Amount",
      detail:
        "Always read the verified account holder name shown inside your UPI app before entering your PIN—especially on public QR standees.",
    },
    {
      title: "Lock SIM, Device & App Independently",
      detail:
        "Use a strong device passcode/biometric, keep your UPI PIN unique, and contact your bank/PSP immediately via official in-app support if a phone is lost.",
      limitation:
        "Technical controls like device binding cannot stop a transaction if the legitimate owner is socially engineered into typing their own PIN.",
    },
  ],
  practicalExample: {
    title: "Inspecting an Illustrative Static UPI QR URI",
    summary:
      "When you scan a static UPI QR code, your app reads a structured intent string (illustrative static QR format shown below). Notice how it carries the payee address (pa), payee name (pn), and amount (am)—never your PIN.",
    codeSnippet: `upi://pay?pa=bluebean@bank&pn=BlueBeanCafe&am=250.00&cu=INR&tn=Coffee`,
  },
  knowledgeCheck: [
    {
      id: "upi-q1",
      question:
        "Someone who wants to send you a ₹1,200 refund sends a QR code and asks you to enter your UPI PIN to 'accept' the money. What should you do?",
      options: [
        "Enter your UPI PIN to verify your receiving account",
        "Cancel the request and refuse to enter your PIN",
        "Ask them to lower the amount to ₹1 first and enter your PIN",
      ],
      correctIndex: 1,
      explanation:
        "In UPI, your PIN is strictly for authorizing outgoing debits. Incoming transfers happen automatically without you scanning a QR or entering a PIN.",
    },
    {
      id: "upi-q2",
      question:
        "Which security control prevents an attacker on another device from logging into your UPI account using only your phone number?",
      options: [
        "Device and SIM binding verified on your physical handset",
        "Hiding your Virtual Payment Address from merchants",
        "Enabling dark mode inside the UPI application",
      ],
      correctIndex: 0,
      explanation:
        "UPI apps bind your profile to your physical device and registered SIM card via encrypted SMS verification during setup.",
    },
  ],
  faqs: [
    {
      question: "Does the merchant see my bank account number when I pay via UPI?",
      answer:
        "No. UPI uses Virtual Payment Addresses (VPAs) and central NPCI routing so your underlying bank account number and IFSC remain hidden from the merchant.",
    },
    {
      question: "What if money is debited from my bank but the merchant didn't receive it?",
      answer:
        "UPI uses atomic settlement and automated reconciliation; failed or timed-out transactions are normally reversed automatically by the banks. Always use your official UPI app or bank support—never phone numbers found via web search.",
    },
  ],
  references: [
    {
      title: "NPCI — Unified Payments Interface (UPI) Overview",
      subtitle: "National Payments Corporation of India (npci.org.in)",
      href: "https://www.npci.org.in/what-we-do/upi/product-overview",
    },
    {
      title: "RBI — Digital Payment Safety Guidelines",
      subtitle: "Reserve Bank of India (rbi.org.in)",
      href: "https://www.rbi.org.in/",
    },
  ],
  relatedLinks: [
    {
      title: "Fake WhatsApp e-Challan APK Scam",
      subtitle: "See how malicious sideloaded APKs steal banking & UPI credentials",
      href: "/cases/whatsapp-parivahan-apk-scam",
      badge: "Case Study",
    },
    {
      title: "DPDP Act 2023 & Rules 2025",
      subtitle: "Understand how India's privacy law protects digital personal data",
      href: "/basics/dpdpa",
      badge: "Privacy Law",
    },
    {
      title: "PCI DSS Security Standard",
      subtitle: "Contrast UPI bank-to-bank transfers with cardholder data rules",
      href: "/standards/pci-dss",
      badge: "Standard",
    },
  ],
};
