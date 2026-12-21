export interface NetworkStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface NetworkMnemonic {
  title: string;
  phrase: string;
  breakdown: string;
}

export interface NetworkBeginnerSection {
  module: 1 | 2 | 3;
  slug: string;
  number: string;
  badge: string;
  title: string;
  cardSummary: string;
  image: string;
  imageAlt: string;
  intro: string;
  steps: NetworkStep[];
  mnemonic?: NetworkMnemonic;
  securityTakeaway: string;
  deepDiveHref: string;
  deepDiveLabel: string;
}

export interface NetworkModuleGroup {
  id: "module-1" | "module-2" | "module-3";
  moduleNumber: 1 | 2 | 3;
  badge: string;
  title: string;
  subtitle: string;
  lessonBadge: string;
  sections: NetworkBeginnerSection[];
}

export const NETWORK_HERO_META = {
  badge: "CYBERWALLAH NETWORKS · 3 MODULES · 18 VISUAL LESSONS",
  title: "Networks for Beginners",
  subtitle:
    "Learn how the internet actually works in plain English—with simple pictures, zero heavy jargon, and the core security basics every student needs.",
};

export const NETWORK_MODULE_1_SECTIONS: NetworkBeginnerSection[] = [
  {
    module: 1,
    slug: "how-data-travels",
    number: "1.1",
    badge: "SECTION 1.1",
    title: "How Data Travels",
    cardSummary:
      "Follow a message from tapping Send through Wi-Fi routers and undersea fiber cables to a real server.",
    image: "/images/networks/how-data-travels.webp",
    imageAlt:
      "Beginner illustration showing a message wrapped as digital envelopes traveling from a laptop through a Wi-Fi router, undersea cables, internet routers, and a website server",
    intro:
      'When you tap "Send" on a message, it does not float through the sky in a cloud. It gets packed into tiny digital envelopes called packets and travels through real Wi-Fi routers, underground wires, and undersea cables.',
    steps: [
      {
        stepNumber: 1,
        title: "Tap 'Send'",
        description:
          "Your phone or laptop slices your message into small, numbered digital envelopes called packets so they can travel quickly without clogging the line.",
      },
      {
        stepNumber: 2,
        title: "Home Wi-Fi Router",
        description:
          "Like a neighborhood post office, your Wi-Fi box catches the radio signals from your device and hands them onto the wired cable leading out of your home.",
      },
      {
        stepNumber: 3,
        title: "Undersea & Underground Cables",
        description:
          "Across cities and oceans, packets shoot along hair-thin glass fiber cables as super-fast blinks of laser light buried underground and along the sea floor.",
      },
      {
        stepNumber: 4,
        title: "Internet Routers",
        description:
          "Along the way, specialized internet routers act like digital postmen—reading the destination label on each envelope and picking the fastest open road.",
      },
      {
        stepNumber: 5,
        title: "Website Server",
        description:
          "The destination computer collects all the envelopes, puts the message back together in order, and immediately sends a reply packet traveling back to your screen.",
      },
    ],
    securityTakeaway:
      "Because packets pass through many routers and cables, anyone on the path could peek if they aren't locked (encrypted). That's why we always look for HTTPS.",
    deepDiveHref: "/learn/fetch-to-wire-encapsulation",
    deepDiveLabel: "Lesson 1.1: From fetch() to Physical Wire",
  },
  {
    module: 1,
    slug: "ip-and-mac-address",
    number: "1.2",
    badge: "SECTION 1.2",
    title: "IP Address vs. MAC Address",
    cardSummary:
      "Understand your permanent hardware passport (MAC) and your temporary Wi-Fi room number (IP & DHCP).",
    image: "/images/networks/ip-and-mac-address.webp",
    imageAlt:
      "Beginner illustration comparing a permanent factory MAC passport card with a temporary 192.168.1.3 hotel room IP address handed out by a DHCP Wi-Fi router",
    intro:
      "Every device on a network has two different names: one permanent ID stamped at the factory, and one temporary address that changes whenever you join a new Wi-Fi network.",
    steps: [
      {
        stepNumber: 1,
        title: "MAC Address = Your Permanent Passport",
        description:
          "Burned into your phone or laptop's Wi-Fi chip before it leaves the factory, a MAC address stays with your hardware permanently to identify it locally.",
      },
      {
        stepNumber: 2,
        title: "IP Address = Your Temporary Hotel Room Number",
        description:
          "Numbers like 192.168.1.3 tell the network where you are sitting right now so replies know which exact room to knock on.",
      },
      {
        stepNumber: 3,
        title: "DHCP = The Hotel Reception Desk",
        description:
          "As soon as you connect, your router runs DHCP—automatically handing your device an open IP address so you never have to type one in by hand.",
      },
      {
        stepNumber: 4,
        title: "Moving Networks",
        description:
          "When you walk into a cafe and join their Wi-Fi, their reception desk assigns you a brand-new IP room number while your MAC passport stays identical.",
      },
    ],
    mnemonic: {
      title: "IP vs. MAC",
      phrase:
        "MAC = Manufacturer's Address Card (permanent) · IP = Internet Place (temporary)",
      breakdown:
        "Your laptop's factory card stays the same forever, while its Wi-Fi place changes at home, school, or a cafe.",
    },
    securityTakeaway:
      "Attackers can sometimes fake their MAC address (MAC spoofing) to pretend to be another device on the same Wi-Fi, so networks shouldn't trust devices based only on their address.",
    deepDiveHref: "/learn/ip-mac-and-dhcp",
    deepDiveLabel: "Lesson 1.2: IP Addresses, MAC & DHCP",
  },
  {
    module: 1,
    slug: "ports-and-sockets",
    number: "1.3",
    badge: "SECTION 1.3",
    title: "Ports & Sockets",
    cardSummary:
      "See how IP addresses find the building while ports (80, 443, 22) route data to the right app door.",
    image: "/images/networks/ports-and-sockets.webp",
    imageAlt:
      "Beginner illustration of a building marked with an IP address and numbered doors for Port 80 HTTP, padlocked Port 443 HTTPS, and Port 22 SSH",
    intro:
      "An IP address brings data to the right building (computer). A port number tells your computer which exact door (app or service) that data belongs to.",
    steps: [
      {
        stepNumber: 1,
        title: "Port 80 = Regular Web Door (HTTP)",
        description:
          "When a server listens on door 80, it welcomes normal unencrypted website traffic from browsers asking for pages.",
      },
      {
        stepNumber: 2,
        title: "Port 443 = Locked Secure Web Door (HTTPS)",
        description:
          "Modern websites answer on door 443, where browsers and servers lock every message inside an encrypted tunnel before talking.",
      },
      {
        stepNumber: 3,
        title: "Port 22 = Remote Admin Door (SSH)",
        description:
          "Engineers use door 22 like a staff-only back entrance to log into servers safely from afar and manage software or fix issues.",
      },
      {
        stepNumber: 4,
        title: "Socket = Full Address",
        description:
          "Put the building's IP address and the app's port number together (building IP + door port) and you get a socket—the complete delivery address.",
      },
    ],
    mnemonic: {
      title: "Remember the 3 Big Doors",
      phrase: "80 = Open Web · 443 = Secure Web · 22 = Admin Shell (SSH)",
      breakdown:
        "Twin 2s (22) = two-way admin terminal. 443 = the locked HTTPS door you see in your browser.",
    },
    securityTakeaway:
      "Hackers scan computers to find open, unlocked doors (unused ports). Defenders close every door they don't need using a firewall.",
    deepDiveHref: "/learn/udp-ports-and-dns-speed",
    deepDiveLabel: "Lesson 1.8: UDP Ports & Speed",
  },
  {
    module: 1,
    slug: "tcp-vs-udp",
    number: "1.4",
    badge: "SECTION 1.4",
    title: "How a Connection Happens: TCP vs. UDP",
    cardSummary:
      "Compare TCP's polite phone call with UDP's fast paper airplanes—and how floods target handshakes.",
    image: "/images/networks/tcp-vs-udp.webp",
    imageAlt:
      "Beginner split illustration comparing TCP as a three-step phone call delivering numbered packets in order against UDP throwing fast paper airplanes",
    intro:
      "Before two computers chat, they choose how to talk: carefully double-checking every word (TCP), or speaking as fast as possible without waiting for replies (UDP).",
    steps: [
      {
        stepNumber: 1,
        title: "TCP = A Polite Phone Call",
        description:
          'Two devices greet each other first ("Hello?" -> "I hear you!" -> "Okay, let\'s talk")—a 3-step check called a handshake before sharing data.',
      },
      {
        stepNumber: 2,
        title: "Reliable Delivery",
        description:
          "If a packet gets dropped or arrives late during a TCP call, TCP automatically notices the missing piece, resends it, and puts everything back in order.",
      },
      {
        stepNumber: 3,
        title: "UDP = Throwing Paper Airplanes",
        description:
          "UDP skips the phone call greeting and sends packets straight away as fast as possible, never pausing to resend a folded airplane that missed.",
      },
      {
        stepNumber: 4,
        title: "Where Each Is Used",
        description:
          "Websites, file downloads, and logins pick TCP so nothing breaks; live video calls and online games pick UDP because speed beats a tiny glitch.",
      },
    ],
    mnemonic: {
      title: "TCP vs. UDP",
      phrase: "TCP = Talk Carefully & Politely · UDP = Ultra-fast, Drop Packets",
      breakdown:
        "TCP double-checks every word like a phone call; UDP throws paper planes for pure speed.",
    },
    securityTakeaway:
      'Attackers can overwhelm a server by starting thousands of fake TCP "Hello?" calls and never hanging up (a SYN Flood attack).',
    deepDiveHref: "/learn/tcp-three-way-handshake",
    deepDiveLabel: "Lesson 1.11: TCP 3-Way Handshake",
  },
  {
    module: 1,
    slug: "osi-layers-security",
    number: "1.5",
    badge: "SECTION 1.5",
    title: "The OSI Layers & Where Security Lives",
    cardSummary:
      "Tour the 7-floor internet building model and see how firewalls and encryption lock multiple floors.",
    image: "/images/networks/osi-layers-security.webp",
    imageAlt:
      "Beginner cutaway illustration of a 7-floor building representing OSI layers, showing top app firewalls, middle encryption locks, and bottom network switches",
    intro:
      "Think of the internet like a 7-floor office building. Every message travels down all 7 floors on your device, crosses the wire, and climbs back up all 7 floors on the website's server.",
    steps: [
      {
        stepNumber: 1,
        title: "Top Floors (Layers 5–7)",
        description:
          "These are the friendly apps and tools you actually see and touch, like your web browser, email client, and everyday web requests (HTTP).",
      },
      {
        stepNumber: 2,
        title: "Middle Floors (Layers 3–4)",
        description:
          "This packing and navigation department wraps your app data with door numbers (TCP/UDP ports) and street addresses (IP routing).",
      },
      {
        stepNumber: 3,
        title: "Bottom Floors (Layers 1–2)",
        description:
          "Down in the basement, local Wi-Fi chips, MAC addresses, network switches, and physical fiber or copper wires turn data into real electrical or light pulses.",
      },
      {
        stepNumber: 4,
        title: "Where Security Lives",
        description:
          "Web firewalls protect the top app floor, encryption locks data safely across the journey, and smart network switches guard the bottom floors.",
      },
    ],
    mnemonic: {
      title: "The 7 OSI Layers",
      phrase:
        "Bottom → Top (1 to 7): Please Do Not Throw Sausage Pizza Away",
      breakdown:
        "Physical · Data Link · Network · Transport · Session · Presentation · Application. (Reverse 7 to 1: All People Seem To Need Data Processing.)",
    },
    securityTakeaway:
      'Thinking in layers helps defenders place multiple locks ("Defense in Depth")—if a hacker slips past one floor, another lock stops them.',
    deepDiveHref: "/learn/osi-tcpip-and-netcat",
    deepDiveLabel: "Lesson 1.5: OSI, TCP/IP & Netcat",
  },
  {
    module: 1,
    slug: "http-vs-https",
    number: "1.6",
    badge: "SECTION 1.6",
    title: "HTTP vs. HTTPS",
    cardSummary:
      "Learn the difference between an open postcard (HTTP) and a padlocked safe (HTTPS) on public Wi-Fi.",
    image: "/images/networks/http-vs-https.webp",
    imageAlt:
      "Beginner comparison illustration showing HTTP as an open postcard readable by snoopers versus HTTPS as a locked steel safe verified by a TLS certificate",
    intro:
      "Whenever you browse a website, your browser either sends a readable postcard (HTTP) or locks your message inside a secret safe (HTTPS).",
    steps: [
      {
        stepNumber: 1,
        title: "HTTP = Sending a Postcard",
        description:
          "Plain HTTP writes your request out in the open. Anyone sitting on the same Wi-Fi or passing router along the way can read your password.",
      },
      {
        stepNumber: 2,
        title: "HTTPS = Sending a Locked Safe",
        description:
          "HTTPS scrambles your messages using strong encryption before they leave your browser, so only you and the real website hold the key.",
      },
      {
        stepNumber: 3,
        title: "The Padlock Icon & Certificates",
        description:
          "Every trusted HTTPS website carries a signed digital ID card called a certificate, proving to your browser that it isn't a sneaky lookalike.",
      },
      {
        stepNumber: 4,
        title: "Why You Always Check the URL",
        description:
          "Look at the address bar before entering personal details: an https:// link and valid site name mean nobody on public Wi-Fi can eavesdrop on the wire.",
      },
    ],
    mnemonic: {
      title: "Spot the Safe Site",
      phrase: "S = Safe (HTTPS locks your secrets)",
      breakdown:
        "No 'S' means it travels like an open postcard anyone on the Wi-Fi can read.",
    },
    securityTakeaway:
      "Never type a password, OTP, or card number on a plain http:// site—especially on public cafe or airport Wi-Fi.",
    deepDiveHref: "/learn/http-overview-and-evolution",
    deepDiveLabel: "Lesson 2.5: HTTP Overview & Evolution",
  },
];

export const NETWORK_MODULE_2_SECTIONS: NetworkBeginnerSection[] = [
  {
    module: 2,
    slug: "how-dns-works",
    number: "2.1",
    badge: "SECTION 2.1",
    title: "How DNS Works",
    cardSummary:
      "Discover how the internet's giant phonebook turns easy website names like youtube.com into IP numbers in milliseconds.",
    image: "/images/networks/how-dns-works.webp",
    imageAlt:
      "Beginner illustration showing a browser asking a giant DNS Phonebook server to look up youtube.com and returning IP 142.250.195.46 in milliseconds",
    intro:
      "Humans are great at remembering names like youtube.com, while computers only understand numbers like 142.250.195.46. DNS is the internet's super-fast phonebook that translates names into numbers every time you open a site.",
    steps: [
      {
        stepNumber: 1,
        title: "You Type a Name",
        description:
          "You type youtube.com into your browser and press Enter.",
      },
      {
        stepNumber: 2,
        title: "Your Browser Asks the Phonebook",
        description:
          'Your device sends a quick question to a DNS server: "What IP number belongs to youtube.com?"',
      },
      {
        stepNumber: 3,
        title: "DNS Finds the Number",
        description:
          "The DNS phonebook looks up the matching IP address and sends it back in milliseconds.",
      },
      {
        stepNumber: 4,
        title: "Your Browser Connects",
        description:
          "Now that your device has the real IP number, it connects straight to the website server.",
      },
    ],
    mnemonic: {
      title: "What Is DNS?",
      phrase: "DNS = Digital Name Search (The Internet's Phonebook)",
      breakdown:
        "It turns human-friendly website names into computer-friendly IP addresses.",
    },
    securityTakeaway:
      "If an attacker tricks your device with a fake DNS answer (DNS Spoofing), typing your real bank's name could secretly send you to a fake lookalike website.",
    deepDiveHref: "/learn/how-dns-works-resolution",
    deepDiveLabel: "Lesson 2.3: How DNS Resolution Works",
  },
  {
    module: 2,
    slug: "switches-routers-nat",
    number: "2.2",
    badge: "SECTION 2.2",
    title: "Switches vs. Routers vs. NAT",
    cardSummary:
      "Learn how switches connect one room, routers connect the world, and NAT lets all your home devices share one public IP.",
    image: "/images/networks/switches-routers-nat.webp",
    imageAlt:
      "Beginner illustration showing a local room switch, a front-door router, and NAT mapping private 192.168.1.x devices behind one shared public IP street address",
    intro:
      "Inside your house or school, dozens of phones, laptops, and TVs share a single internet connection. Switches, routers, and NAT work together like a building manager to keep every message going to the right device.",
    steps: [
      {
        stepNumber: 1,
        title: "Switch (Inside One Room)",
        description:
          "Connects devices inside the same local network (like office computers or your home Wi-Fi group) using their MAC addresses.",
      },
      {
        stepNumber: 2,
        title: "Router (Between Networks)",
        description:
          "Sits at the front door of your home or office and directs traffic out to the wider internet.",
      },
      {
        stepNumber: 3,
        title: "NAT (One Shared Address)",
        description:
          "Network Address Translation lets 10 devices with private home IPs (192.168.1.x) share a single public IP address—just like an apartment building sharing one street address.",
      },
      {
        stepNumber: 4,
        title: "Replies Return Safely",
        description:
          "When a website replies, your router remembers which device asked for it and delivers the packet back to the right phone or laptop.",
      },
    ],
    mnemonic: {
      title: "Switch vs. Router vs. NAT",
      phrase:
        "Switch = Same Room · Router = Roads Out · NAT = Shared Street Address",
      breakdown:
        "Switches talk locally, routers talk globally, and NAT hides multiple private home devices behind one public IP.",
    },
    securityTakeaway:
      "Because NAT hides your individual home devices behind one router address, strangers on the internet can't directly knock on your laptop's door unless you open a port.",
    deepDiveHref: "/learn/routing-switches-and-nat",
    deepDiveLabel: "Lesson 1.6: Routing, Switches & NAT",
  },
  {
    module: 2,
    slug: "firewalls-explained",
    number: "2.3",
    badge: "SECTION 2.3",
    title: "Firewalls Explained",
    cardSummary:
      "See how a firewall acts as a digital security guard—checking every packet against a rule list before letting it inside.",
    image: "/images/networks/firewalls-explained.webp",
    imageAlt:
      "Beginner illustration of a friendly firewall shield guard at a fortress gate allowing clean Port 443 web packets and blocking suspicious Port 22 traffic",
    intro:
      "A firewall is the security guard standing at the front gate of a computer or company network. It checks every incoming and outgoing packet against a simple list of rules to decide who gets in and who gets stopped.",
    steps: [
      {
        stepNumber: 1,
        title: "The Rule List",
        description:
          'Rules say things like "Allow website traffic on door 443" and "Block unknown traffic on admin door 22."',
      },
      {
        stepNumber: 2,
        title: "Network Firewall (Checks the Envelope)",
        description:
          "Looks at the source IP, destination IP, and port number—fast, simple, and effective for blocking bad doors.",
      },
      {
        stepNumber: 3,
        title: "WAF / Web App Firewall (Checks Inside)",
        description:
          "Reads the actual web message inside the envelope to catch malicious code like SQL Injection before it hits a website.",
      },
      {
        stepNumber: 4,
        title: "Default Deny",
        description:
          "The safest rule is simple—block everything by default, and only allow the exact doors your app truly needs.",
      },
    ],
    mnemonic: {
      title: "Firewall Rule of Thumb",
      phrase: "Block All, Allow Few",
      breakdown:
        "Only open the exact doors (ports) you need—every extra open door is an extra risk.",
    },
    securityTakeaway:
      "Even a strong server can get hacked if its firewall accidentally leaves an admin door or database port open to the whole internet.",
    deepDiveHref: "/dictionary/firewall",
    deepDiveLabel: "A–Z Dictionary: Firewall",
  },
  {
    module: 2,
    slug: "proxies-and-vpns",
    number: "2.4",
    badge: "SECTION 2.4",
    title: "Proxies & VPNs",
    cardSummary:
      "Understand the difference between a proxy (a middleman for one app) and a VPN (an encrypted tunnel for everything).",
    image: "/images/networks/proxies-and-vpns.webp",
    imageAlt:
      "Beginner split illustration comparing a single-app proxy middleman mask against a full-device encrypted VPN tunnel across public cafe Wi-Fi",
    intro:
      "When you want extra privacy online, you hear two big words: Proxy and VPN. Both sit between you and the website you're visiting—but a VPN protects a whole lot more.",
    steps: [
      {
        stepNumber: 1,
        title: "Proxy (The Middleman)",
        description:
          "You ask a proxy server to fetch a website for you. The website sees the proxy's address instead of yours—great for one browser or app.",
      },
      {
        stepNumber: 2,
        title: "VPN (The Secret Tunnel)",
        description:
          "A Virtual Private Network wraps all your device's internet traffic inside an encrypted tunnel from your device to a secure VPN server.",
      },
      {
        stepNumber: 3,
        title: "Public Wi-Fi Protection",
        description:
          "Inside a VPN tunnel, someone snooping on cafe or airport Wi-Fi only sees scrambled unreadable data.",
      },
      {
        stepNumber: 4,
        title: "What a VPN Does NOT Do",
        description:
          "A VPN hides your traffic on the wire, but it cannot stop phishing links, weak passwords, or infected downloads.",
      },
    ],
    mnemonic: {
      title: "Proxy vs. VPN",
      phrase: "Proxy = Mask for One App · VPN = Locked Tunnel for Everything",
      breakdown:
        "A proxy hides where a single request comes from; a VPN encrypts and tunnels your entire device.",
    },
    securityTakeaway:
      "Always use HTTPS—and turn on a trusted VPN when connecting to public cafe, hotel, or airport Wi-Fi.",
    deepDiveHref: "/dictionary/vpn",
    deepDiveLabel: "A–Z Dictionary: Virtual Private Network (VPN)",
  },
  {
    module: 2,
    slug: "ping-and-traceroute",
    number: "2.5",
    badge: "SECTION 2.5",
    title: "Ping & Traceroute",
    cardSummary:
      "Learn how two simple tools check if a server is awake (Ping) and reveal every router stop along the road (Traceroute).",
    image: "/images/networks/ping-and-traceroute.webp",
    imageAlt:
      "Beginner illustration showing Ping as an echo sonar check returning 15ms and Traceroute mapping Hop 1, Hop 2, Hop 3, and Hop 4 routers along a road",
    intro:
      "When a website feels slow or won't load, how do engineers figure out what went wrong? They use two tiny built-in tools called Ping and Traceroute.",
    steps: [
      {
        stepNumber: 1,
        title: 'Ping ("Are You There?")',
        description:
          "Sends a tiny test packet to a server and times how many milliseconds it takes to echo back.",
      },
      {
        stepNumber: 2,
        title: "Fast vs. Slow Ping",
        description:
          "15ms means the server is close and healthy; Request timed out means it's unreachable or blocking pings.",
      },
      {
        stepNumber: 3,
        title: 'Traceroute ("Show Me the Road")',
        description:
          "Sends packets that expire one hop at a time, asking every router along the way to reply with its name.",
      },
      {
        stepNumber: 4,
        title: "Spotting Bottlenecks",
        description:
          "If Hop 1–3 are fast and Hop 4 stops replying, you know exactly where the traffic jam happened.",
      },
    ],
    mnemonic: {
      title: "Ping vs. Traceroute",
      phrase: "Ping = Echo Check · Traceroute = Road Map",
      breakdown:
        "Ping tells you IF a server replies; Traceroute shows you EVERY stop along the way.",
    },
    securityTakeaway:
      "Many companies turn off public Ping replies on sensitive servers so attackers can't easily tell which computers are turned on.",
    deepDiveHref: "/learn/icmp-ping-and-traceroute",
    deepDiveLabel: "Lesson 1.7: ICMP, Ping & Traceroute",
  },
  {
    module: 2,
    slug: "common-network-attacks",
    number: "2.6",
    badge: "SECTION 2.6",
    title: "Common Network Attacks",
    cardSummary:
      "See how DDoS, Man-in-the-Middle, and Port Scanning work visually—and which defenses stop each one.",
    image: "/images/networks/common-network-attacks.webp",
    imageAlt:
      "Beginner three-panel cartoon illustration showing DDoS floods stopped by rate limits, Man-in-the-Middle spies stopped by HTTPS, and Port Scans stopped by firewalls",
    intro:
      "Now that you know how packets, DNS, ports, firewalls, and HTTPS work, you can spot the three most famous network attacks in seconds.",
    steps: [
      {
        stepNumber: 1,
        title: "DDoS (Crowding the Door)",
        description:
          "Attackers flood a website with thousands of fake requests at once so real visitors can't get inside. Defense: Firewalls, rate limiting, and CDNs.",
      },
      {
        stepNumber: 2,
        title: "Man-in-the-Middle (Eavesdropping)",
        description:
          "A spy secretly sits between you and a router to read or alter unencrypted messages. Defense: HTTPS and VPNs.",
      },
      {
        stepNumber: 3,
        title: "Port Scanning (Jiggling Door Handles)",
        description:
          "An attacker checks hundreds of ports on a server to find one that was left unlocked by mistake. Defense: Firewalls closing unused ports.",
      },
      {
        stepNumber: 4,
        title: "Defense in Depth",
        description:
          "No single lock stops everything—real security combines encryption, firewalls, strong passwords, and regular updates.",
      },
    ],
    mnemonic: {
      title: "The 3 Classic Attacks",
      phrase: "DDoS = Too Many · MitM = Middle Spy · Scan = Open Doors",
      breakdown:
        "Stop floods with rate limits, spies with HTTPS/VPN, and scanners by closing unused ports.",
    },
    securityTakeaway:
      "Every single attack targets one of the building blocks you just learned—understanding the basics makes you much harder to trick.",
    deepDiveHref: "/dictionary/ddos",
    deepDiveLabel: "A–Z Dictionary: Distributed Denial of Service (DDoS)",
  },
];

export const NETWORK_MODULE_3_SECTIONS: NetworkBeginnerSection[] = [
  {
    module: 3,
    slug: "public-vs-private-ip",
    number: "3.1",
    badge: "SECTION 3.1",
    title: "Public vs. Private IP Addresses",
    cardSummary:
      "Learn why your home devices use private 192.168.x.x numbers inside while the outside internet only sees one public IP.",
    image: "/images/networks/public-vs-private-ip.webp",
    imageAlt:
      "Beginner illustration comparing private inside home IP addresses (192.168.1.2, .3, .4) with one shared public street address IP (203.0.113.10) outside",
    intro:
      "Not every IP address is visible to the whole world. Your home Wi-Fi uses private addresses inside your walls, while your internet provider gives your whole house one single public address.",
    steps: [
      {
        stepNumber: 1,
        title: "Private IP (Inside Your House)",
        description:
          "Numbers like 192.168.1.2, .3, and .4 are used only inside your home or school Wi-Fi—thousands of other houses use those exact same numbers.",
      },
      {
        stepNumber: 2,
        title: "Public IP (Your Street Address)",
        description:
          "The single unique number your internet company gives your router so websites know where to send replies back.",
      },
      {
        stepNumber: 3,
        title: "Router Bridges Both",
        description:
          "When you visit a website, your router swaps your private IP for the public IP on the way out—and swaps it back when the reply arrives.",
      },
      {
        stepNumber: 4,
        title: "Why This Helps",
        description:
          "Strangers outside can only see your router's front door, not every individual phone or laptop inside your room.",
      },
    ],
    mnemonic: {
      title: "Private vs. Public IP",
      phrase: "Private = Room Number Inside · Public = Street Address Outside",
      breakdown:
        "Room numbers repeat in every building, while each building has one public street address.",
    },
    securityTakeaway:
      "Never expose internal devices—like home cameras or private databases—straight to a public IP without strong passwords and a firewall.",
    deepDiveHref: "/learn/cidr-and-subnet-masks",
    deepDiveLabel: "Lesson 1.3: CIDR & Subnet Masks",
  },
  {
    module: 3,
    slug: "wifi-security-wpa2-wpa3",
    number: "3.2",
    badge: "SECTION 3.2",
    title: "Wi-Fi Security Locks",
    cardSummary:
      "See how Wi-Fi travels through the air and which security locks (WPA2 and WPA3) keep neighbors from peeking at your data.",
    image: "/images/networks/wifi-security-wpa2-wpa3.webp",
    imageAlt:
      "Beginner comparison illustration of Open Wi-Fi, WPA2 with a silver padlock, and WPA3 with a glowing golden super-shield padlock",
    intro:
      "Unlike a cable plugged into a wall, Wi-Fi sends radio waves through the air around your house. Without a good lock on your Wi-Fi, anyone nearby with a laptop can listen in.",
    steps: [
      {
        stepNumber: 1,
        title: "Open Wi-Fi (No Lock)",
        description:
          "Like talking out loud in a crowded cafe—no password needed, so anyone nearby can see unencrypted traffic.",
      },
      {
        stepNumber: 2,
        title: "WEP (Old Broken Lock)",
        description:
          "An outdated 1990s Wi-Fi lock that attackers can crack in minutes. Never use it.",
      },
      {
        stepNumber: 3,
        title: "WPA2 (Strong Everyday Lock)",
        description:
          "The standard password lock protecting most homes and offices today—safe when paired with a long password.",
      },
      {
        stepNumber: 4,
        title: "WPA3 (Newest Super Lock)",
        description:
          "The modern upgrade that makes guessing passwords much harder and scrambles traffic better even on public hotspots.",
      },
    ],
    mnemonic: {
      title: "Wi-Fi Lock Order",
      phrase: "Open (None) < WEP (Weak) < WPA2 (Good) < WPA3 (Best)",
      breakdown:
        "Higher numbers mean stronger protection—always choose WPA2 or WPA3 on your home router.",
    },
    securityTakeaway:
      "On open cafe, hotel, or airport Wi-Fi, always make sure websites use HTTPS and consider turning on a trusted VPN.",
    deepDiveHref: "/dictionary/wep-wpa2-wpa3",
    deepDiveLabel: "A–Z Dictionary: WEP, WPA2 & WPA3",
  },
  {
    module: 3,
    slug: "bandwidth-vs-latency",
    number: "3.3",
    badge: "SECTION 3.3",
    title: "Bandwidth vs. Latency",
    cardSummary:
      "Understand the difference between how much data fits on the road (Bandwidth) and how fast a reply arrives (Latency).",
    image: "/images/networks/bandwidth-vs-latency.webp",
    imageAlt:
      "Beginner split illustration comparing wide 4-lane Bandwidth highway capacity against one fast car measuring 15ms Latency",
    intro:
      "People often say 'my internet is slow,' but that usually means one of two completely different things: the road is too narrow (Bandwidth), or the drive takes too long (Latency).",
    steps: [
      {
        stepNumber: 1,
        title: "Bandwidth (How Wide the Highway Is)",
        description:
          "How much data can travel at the same time, measured in Mbps or Gbps. Big bandwidth helps when downloading huge files or streaming 4K movies.",
      },
      {
        stepNumber: 2,
        title: "Latency (How Fast One Car Arrives)",
        description:
          "How many milliseconds (ms) a single message takes to go from you to a server and back—also called ping.",
      },
      {
        stepNumber: 3,
        title: "Why Games Feel Laggy",
        description:
          "Even with a wide highway (high bandwidth), high latency causes annoying delays in video calls and online games.",
      },
      {
        stepNumber: 4,
        title: "When Both Matter",
        description:
          "Downloading a big game update loves high bandwidth; reacting fast in a game or call loves low latency.",
      },
    ],
    mnemonic: {
      title: "Bandwidth vs. Latency",
      phrase: "Bandwidth = Lane Width · Latency = Travel Time",
      breakdown:
        "More lanes move more cars at once; shorter travel time makes each reply feel instant.",
    },
    securityTakeaway:
      "A DDoS attack works by stuffing every single lane of a website's bandwidth with fake cars so real users get stuck in traffic.",
    deepDiveHref: "/learn/tcp-flow-and-congestion-control",
    deepDiveLabel: "Lesson 2.1: TCP Flow & Congestion Control",
  },
  {
    module: 3,
    slug: "cookies-and-sessions",
    number: "3.4",
    badge: "SECTION 3.4",
    title: "Cookies & Sessions",
    cardSummary:
      "Discover how websites hand you a tiny digital wristband (a cookie) so you stay logged in as you click from page to page.",
    image: "/images/networks/cookies-and-sessions.webp",
    imageAlt:
      "Beginner three-stage illustration showing logging in, receiving a golden VIP session cookie wristband, and returning seamlessly while a shield blocks session spies",
    intro:
      "By itself, HTTP has a terrible memory—it forgets who you are the instant a page finishes loading. Websites solve this by giving your browser a tiny digital wristband called a cookie.",
    steps: [
      {
        stepNumber: 1,
        title: "You Log In Once",
        description:
          "You enter your username and password on a site like your email or school portal.",
      },
      {
        stepNumber: 2,
        title: "The Site Gives You a Cookie",
        description:
          "The server hands your browser a small secret ticket (Session Cookie) proving you already logged in.",
      },
      {
        stepNumber: 3,
        title: "Your Browser Shows It Automatically",
        description:
          "Every time you click a new page on that site, your browser shows the ticket so you stay logged in smoothly.",
      },
      {
        stepNumber: 4,
        title: "Logging Out Destroys the Ticket",
        description:
          "Clicking 'Log Out' tells the server to cancel that wristband so nobody else can reuse it.",
      },
    ],
    mnemonic: {
      title: "What Is a Session Cookie?",
      phrase: "Cookie = Your Digital VIP Wristband",
      breakdown:
        "Show it at the door once you've logged in—don't let anyone take a copy of your wristband.",
    },
    securityTakeaway:
      "If a hacker steals your session cookie (Session Hijacking), they can step right into your logged-in account without even knowing your password.",
    deepDiveHref: "/dictionary/cookies-security-flags",
    deepDiveLabel: "A–Z Dictionary: Cookies & Security Flags",
  },
  {
    module: 3,
    slug: "encryption-basics",
    number: "3.5",
    badge: "SECTION 3.5",
    title: "Encryption Basics: Symmetric vs. Asymmetric",
    cardSummary:
      "Learn the two key-locking tricks behind HTTPS and private messaging—one shared key vs. a public padlock and private key.",
    image: "/images/networks/encryption-basics.webp",
    imageAlt:
      "Beginner split illustration comparing symmetric encryption (one shared golden key) with asymmetric encryption (blue public padlock plus secret coral private key)",
    intro:
      "Encryption turns readable words into scrambled secret code so only the right person can read them. There are two simple ways computers lock messages.",
    steps: [
      {
        stepNumber: 1,
        title: "Symmetric (One Shared Key)",
        description:
          "Both you and your friend use the exact same key to lock and unlock the message. It's super fast—great for big files.",
      },
      {
        stepNumber: 2,
        title: "The Sharing Problem",
        description:
          "How do you safely send that one secret key to a website across the internet without a spy copying it?",
      },
      {
        stepNumber: 3,
        title: "Asymmetric (Two Matching Keys)",
        description:
          "Every website has a Public Key (an open padlock anyone can snap shut) and a Private Key (a secret key only the website holds to open it).",
      },
      {
        stepNumber: 4,
        title: "How HTTPS Uses Both",
        description:
          "HTTPS uses Asymmetric encryption first to safely trade a temporary key, then switches to super-fast Symmetric encryption for the rest of your visit!",
      },
    ],
    mnemonic: {
      title: "Symmetric vs. Asymmetric",
      phrase: "Symmetric = Same Key · Asymmetric = A Pair (Public + Private)",
      breakdown:
        "One shared key for speed; a matched public/private pair to safely share secrets.",
    },
    securityTakeaway:
      "Never share a private key—anyone holding a website's private key can unlock traffic and pretend to be that real site.",
    deepDiveHref: "/dictionary/asymmetric-encryption",
    deepDiveLabel: "A–Z Dictionary: Asymmetric Encryption",
  },
  {
    module: 3,
    slug: "what-happens-url",
    number: "3.6",
    badge: "SECTION 3.6",
    title: "What Happens When You Type a URL",
    cardSummary:
      "Tie Modules 1, 2, and 3 together by following one single click from typing a website name to seeing the page load.",
    image: "/images/networks/what-happens-url.webp",
    imageAlt:
      "Beginner five-step journey illustration showing URL click moving through DNS phonebook, TCP handshake, HTTPS lock, firewall gate, and happy website server",
    intro:
      "Every single time you type a website address and press Enter, a whole team of helpers you just learned about springs into action in less than half a second.",
    steps: [
      {
        stepNumber: 1,
        title: "Step 1 — DNS Lookup",
        description:
          "Your browser asks the internet's phonebook (DNS) for the website's real IP address.",
      },
      {
        stepNumber: 2,
        title: "Step 2 — TCP Handshake",
        description:
          "Your device and the server say a polite 3-step hello (SYN -> SYN-ACK -> ACK) to open a reliable connection.",
      },
      {
        stepNumber: 3,
        title: "Step 3 — HTTPS Encryption Lock",
        description:
          "The server proves its identity and locks the connection using encryption keys so spies can't peek.",
      },
      {
        stepNumber: 4,
        title: "Step 4 — Firewall Check & HTTP Request",
        description:
          "The server's firewall approves your request on port 443, checks your cookie if logged in, and sends back the webpage!",
      },
    ],
    mnemonic: {
      title: "The Full Click Journey",
      phrase: "DNS → TCP → Lock (HTTPS) → Request → Load!",
      breakdown:
        "Find the number, shake hands, lock the box, ask for the page, and enjoy the site.",
    },
    securityTakeaway:
      "Now you know every place defenders protect the internet: DNS checks, closed firewall ports, encrypted HTTPS locks, and safe session cookies.",
    deepDiveHref: "/learn/http-overview-and-evolution",
    deepDiveLabel: "Lesson 2.5: HTTP Overview & Evolution",
  },
];

export const NETWORK_MODULES: NetworkModuleGroup[] = [
  {
    id: "module-1",
    moduleNumber: 1,
    badge: "MODULE 1",
    title: "Module 1: Networking Basics for Beginners",
    subtitle:
      "Six visual walkthroughs—start at 1.1 or jump to any core concept from packets and IP/MAC to ports, TCP/UDP, OSI layers, and HTTPS.",
    lessonBadge: "6 Visual Lessons",
    sections: NETWORK_MODULE_1_SECTIONS,
  },
  {
    id: "module-2",
    moduleNumber: 2,
    badge: "MODULE 2",
    title: "Module 2: How Real Networks & Security Work Together",
    subtitle:
      "See how DNS, switches, routers, NAT, firewalls, VPNs, Ping/Traceroute, and classic network defenses operate together in the real world.",
    lessonBadge: "6 Visual Lessons",
    sections: NETWORK_MODULE_2_SECTIONS,
  },
  {
    id: "module-3",
    moduleNumber: 3,
    badge: "MODULE 3",
    title: "Module 3: Everyday Networks, Wi-Fi & Safe Connections",
    subtitle:
      "Wrap up your networking foundation with private vs. public IPs, Wi-Fi locks (WPA2/WPA3), bandwidth vs. latency, cookies, encryption, and the full URL journey.",
    lessonBadge: "6 Visual Lessons",
    sections: NETWORK_MODULE_3_SECTIONS,
  },
];

export const NETWORK_BEGINNER_SECTIONS: NetworkBeginnerSection[] = [
  ...NETWORK_MODULE_1_SECTIONS,
  ...NETWORK_MODULE_2_SECTIONS,
  ...NETWORK_MODULE_3_SECTIONS,
];

export function getNetworkSectionBySlug(
  slug: string,
): NetworkBeginnerSection | undefined {
  return NETWORK_BEGINNER_SECTIONS.find((section) => section.slug === slug);
}

export function getNetworkModuleForSlug(
  slug: string,
): NetworkModuleGroup | undefined {
  return NETWORK_MODULES.find((mod) =>
    mod.sections.some((section) => section.slug === slug),
  );
}
