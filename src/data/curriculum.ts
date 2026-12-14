export type LessonLabId =
  | "encapsulation"
  | "ip-mac-dhcp"
  | "subnet-bitwise"
  | "gateway-arp-3d"
  | "osi-netcat"
  | "routing-nat"
  | "icmp-traceroute"
  | "udp-playground"
  | "wireshark-capture"
  | "http1-vs-http2";

export interface LessonJargonItem {
  term: string;
  plainEnglish: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  exampleTitle?: string;
  exampleCode?: string;
  highlight?: string;
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CurriculumLesson {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  readTime: string;
  hook: string;
  labId?: LessonLabId;
  labTitle?: string;
  labSubtitle?: string;
  analogy: {
    title: string;
    body: string;
  };
  jargonDecoder: LessonJargonItem[];
  sections: LessonSection[];
  keyTakeaway: string;
  relatedGlossarySlugs: string[];
  relatedCaseSlugs: string[];
  quiz: LessonQuizQuestion[];
}

export const MODULE_1_META = {
  id: "module-1",
  badge: "MODULE 1 · COMPUTER NETWORKS",
  title: "From fetch() to Physical Wire",
  subtitle:
    "Trace a single JavaScript fetch(\"https://api.example.com/profile\") request all the way from browser code down to Wi-Fi radio waves, Ethernet voltage, and fiber-optic light.",
  outcome:
    "By the end of Module 1, you will be able to trace every address (Port, IP, MAC), compute subnet masks with bitwise AND, follow packets across switches, routers, and NAT, debug paths with ICMP (ping and traceroute), read 8-byte UDP and 20–60 byte TCP headers, explain Sequence/ACK numbers, 3-way handshake, 4-way termination, MTU/MSS/PMTUD, and inspect live ports with Netcat.",
};

export const MODULE_1_LESSONS: CurriculumLesson[] = [
  {
    slug: "fetch-to-wire-encapsulation",
    number: "1.1",
    title: "From fetch() to Physical Wire: How Data Gets Wrapped",
    subtitle:
      "How a single line of JavaScript turns into DNS lookups, a 4-tuple socket, HTTP bytes, TCP segments, IP packets, Ethernet frames, and raw physical bits.",
    readTime: "6 min read",
    hook: "When you call fetch(\"https://api.example.com/profile\") in JavaScript, your browser does not magically teleport JSON over the air. It wraps your message inside nested digital envelopes—layer by layer—before blinking light or radio waves leave your device.",
    labId: "encapsulation",
    labTitle: "Interactive Packet Encapsulation Lab",
    labSubtitle:
      "Step through each layer as raw HTTP hex bytes get wrapped with TCP ports, IP addresses, MAC addresses, and turned into physical wire bits.",
    analogy: {
      title: "Everyday Society & Postal Envelope Analogy",
      body: "Think of sending a confidential letter inside a gated apartment society. First you look up your friend's building in the directory (DNS), write the message (HTTP), mark the exact apartment room numbers on an inner folder (TCP ports), put the street and city on the outer postal envelope (IP), hand it to the local building courier with their gate tag (MAC), and finally a truck drives it down the highway (Physical bits).",
    },
    jargonDecoder: [
      {
        term: "What is DNS?",
        plainEnglish:
          "The internet's phonebook: it translates human domain names like api.example.com into numerical IP addresses like 10.0.0.1.",
      },
      {
        term: "What is a Socket 4-Tuple?",
        plainEnglish:
          "The four numbers that uniquely identify one live connection: (Source IP, Source Port, Destination IP, Destination Port), such as 127.0.0.1:3000 → 10.0.0.1:443.",
      },
      {
        term: "What is Encapsulation?",
        plainEnglish:
          "Wrapping data inside headers at each network layer—like placing a letter inside a folder, inside a box, inside a shipping crate.",
      },
      {
        term: "What is a Frame vs. a Packet?",
        plainEnglish:
          "An IP Packet carries Source/Destination IP addresses across the internet; an Ethernet Frame wraps that packet with local MAC addresses for the very next hop.",
      },
    ],
    sections: [
      {
        heading: "1. Starting the Journey: DNS & the Socket 4-Tuple",
        body: "Before a single byte of your API request can move, your operating system asks a DNS resolver for the IP address of api.example.com (suppose it returns 10.0.0.1). Next, your OS opens a network socket identified by a 4-tuple: your local address and temporary client port (for example 127.0.0.1:3000 or 192.168.1.3:54321) paired with the server's address and HTTPS port (10.0.0.1:443).",
        exampleTitle: "Live Connection 4-Tuple",
        exampleCode: `fetch("https://api.example.com/profile")
  ├─ DNS Lookup: api.example.com -> 10.0.0.1
  └─ Socket 4-Tuple:
       Src IP:   127.0.0.1   Src Port:  3000
       Dest IP:  10.0.0.1    Dest Port: 443 (HTTPS)`,
      },
      {
        heading: "2. Application Data to TCP Segment",
        body: "Your HTTP request text (GET /profile HTTP/1.1...) is converted into raw bytes—in memory it looks like hexadecimal bytes such as fe 12 00 0a 47 45 54.... The Transport Layer (TCP) prepends a TCP header containing Source Port 3000, Destination Port 443, and sequence numbers so lost pieces can be reassembled in order. Together, the TCP header + HTTP payload form a TCP Segment.",
        highlight:
          "Memory check: Application creates Bytes (Data) → Transport (TCP) wraps it into a Segment using Ports.",
      },
      {
        heading: "3. IP Packet, Ethernet Frame, and Physical Bits",
        body: "Next, the Network Layer stamps Source IP and Destination IP onto the segment, creating an IP Packet that routers use to navigate across the globe. Then the Data Link Layer wraps that packet inside an Ethernet or Wi-Fi Frame carrying the local Source MAC and next-hop Destination MAC. Finally, your network card converts the entire frame into Physical Layer bits (100100011100...) sent as Wi-Fi radio waves, copper voltage pulses, or fiber-optic laser flashes.",
        exampleTitle: "Layer-by-Layer Stack Summary",
        exampleCode: `Application Data : GET /profile HTTP/1.1  ->  fe 12 00 0a ...
TCP Segment      : [Src Port 3000 | Dest Port 443 | Seq | Data]
IP Packet        : [Src IP 192.168.1.3 | Dest IP 10.0.0.1 | TCP Segment]
Ethernet Frame   : [Src MAC aa:bb:.. | Dest MAC cc:dd:.. | IP Packet | FCS]
Physical Bits    : 1001000111001010... -> Radio / Voltage / Fiber Light`,
      },
    ],
    keyTakeaway:
      "Every web request travels down the stack by adding envelopes (Encapsulation) and travels up the stack at the destination by unwrapping them (Decapsulation).",
    relatedGlossarySlugs: ["http-https", "dns", "tcp-3-way-handshake", "port-and-socket"],
    relatedCaseSlugs: ["polymarket-debugbear-script-hijack"],
    quiz: [
      {
        id: "1-1-q1",
        question:
          "Which four values make up a TCP socket 4-tuple for a fetch() request?",
        options: [
          "Domain name, MAC address, Subnet mask, and Router ID",
          "Source IP, Source Port, Destination IP, and Destination Port",
          "HTTP Method, URL Path, Status Code, and TLS Cipher",
          "Wi-Fi SSID, OUI Prefix, Gateway IP, and DNS Server",
        ],
        correctIndex: 1,
        explanation:
          "A TCP connection is uniquely identified by (Source IP, Source Port, Destination IP, Destination Port)—for example 127.0.0.1:3000 → 10.0.0.1:443.",
      },
      {
        id: "1-1-q2",
        question:
          "What is the correct order of encapsulation from your browser down to the physical wire?",
        options: [
          "Bits → Frame → Packet → Segment → HTTP Bytes",
          "HTTP Bytes → IP Packet → TCP Segment → Ethernet Frame → Bits",
          "HTTP Bytes → TCP Segment → IP Packet → Ethernet Frame → Bits",
          "Ethernet Frame → IP Packet → HTTP Bytes → TCP Segment → Bits",
        ],
        correctIndex: 2,
        explanation:
          "Data starts as Application HTTP bytes, gets wrapped by TCP (Segment), then IP (Packet), then Ethernet/Wi-Fi (Frame), and finally leaves as Physical Bits.",
      },
      {
        id: "1-1-q3",
        question:
          "Why does your browser perform a DNS lookup before opening a TCP socket to api.example.com?",
        options: [
          "To convert the human domain name into a numerical IP address routers can forward",
          "To encrypt the HTTP payload using AES-256",
          "To assign your laptop a brand-new MAC address",
          "To bypass the server's port 443 firewall",
        ],
        correctIndex: 0,
        explanation:
          "IP routers only understand numerical IP addresses (like 10.0.0.1), not English hostnames like api.example.com, so DNS translates the name first.",
      },
    ],
  },
  {
    slug: "ip-mac-and-dhcp",
    number: "1.2",
    title: "IPv4, MAC Addresses & How DHCP Hands Out IPs",
    subtitle:
      "Why your device needs both a changeable postal IP address (32-bit IPv4) and a hardware factory ID (48-bit MAC), plus how your router assigns Wi-Fi IPs automatically.",
    readTime: "6 min read",
    hook: "If your laptop already has a permanent MAC address burned into its Wi-Fi chip, why does it still need an IP address—and who gives you 192.168.1.3 the moment you join café Wi-Fi?",
    labId: "ip-mac-dhcp",
    labTitle: "Interactive IPv4, MAC & DHCP Lab",
    labSubtitle:
      "Click octets of 192.168.1.4 to inspect 8-bit binary, split a 48-bit MAC into OUI vs. NIC ID, and simulate a DHCP router lease.",
    analogy: {
      title: "Passport Number vs. Temporary Hotel Room",
      body: "Your MAC address is like your hardware serial number (permanent identity stamped at birth), while your IP address is like your temporary hotel room number (192.168.1.3). When you travel from home Wi-Fi to a college campus, your hardware stays the same, but the local reception desk (DHCP server) hands you a new room number that fits that building.",
    },
    jargonDecoder: [
      {
        term: "What is an IPv4 Address?",
        plainEnglish:
          "A 32-bit logical address written as four decimal numbers from 0 to 255 (called octets), such as 192.168.1.3. Each octet is 8 bits (1 byte).",
      },
      {
        term: "What is a MAC Address?",
        plainEnglish:
          "A 48-bit (6-byte) hardware identifier written in hex, like 00:1a:2b:3c:4d:5e. The first 3 bytes (OUI) identify the maker (Apple, Intel); the last 3 bytes identify the chip.",
      },
      {
        term: "What is DHCP?",
        plainEnglish:
          "Dynamic Host Configuration Protocol—the automatic welcome service on your router (like 192.168.1.1) that leases you an IP, subnet mask, gateway, and DNS when you connect.",
      },
      {
        term: "What is MAC Spoofing?",
        plainEnglish:
          "Changing the MAC address reported by your OS in software—for privacy (randomizing Wi-Fi tracking) or maliciously to impersonate another device on a LAN.",
      },
    ],
    sections: [
      {
        heading: "1. Anatomy of an IPv4 Address (a.b.c.d = 32 Bits)",
        body: "An IPv4 address like 192.168.1.3 looks like four separate numbers, but to a computer it is one continuous 32-bit binary number split into four 8-bit octets (4 x 8 = 32 bits). Because each 8-bit octet ranges from 00000000 (0) to 11111111 (255), every IPv4 segment must stay between 0 and 255—there are ~4.3 billion (2^32) possible IPv4 addresses total.",
        exampleTitle: "IPv4 Decimal to 32-Bit Binary",
        exampleCode: `IPv4 Address :  192   .   168   .    1    .    3
8-bit Octets : 11000000 . 10101000 . 00000001 . 00000011   (Total = 32 bits)`,
      },
      {
        heading: "2. Anatomy of a MAC Address (48 Bits = 6 Bytes) & Spoofing",
        body: "A Media Access Control (MAC) address is 48 bits long (6 hexadecimal byte pairs), such as 00:1a:2b:3c:4d:5e. The first 24 bits (00:1a:2b) are the OUI (Organizationally Unique Identifier) assigned to the hardware manufacturer, and the last 24 bits (3c:4d:5e) uniquely identify that specific network card (NIC). Security note: while a MAC is burned into firmware, modern operating systems can override it in software—called MAC spoofing. Phones use MAC randomization legally to stop mall Wi-Fi tracking, while attackers spoof trusted MACs to bypass weak MAC-allowlist filters.",
        exampleTitle: "48-Bit MAC Breakdown",
        exampleCode: `MAC Address : 00 : 1a : 2b  |  3c : 4d : 5e
              └─ 24-bit OUI ─┘  └─ 24-bit NIC ID ─┘
              (Vendor Prefix)   (Device Specific)`,
        highlight:
          "Never rely on MAC filtering alone for Wi-Fi or corporate security—an attacker sniffing traffic can spoof an allowed MAC in one command.",
      },
      {
        heading: "3. How Your Router Assigns IPs via DHCP (DORA)",
        body: "When your phone joins home Wi-Fi, it has no IP yet. It shouts a broadcast onto the local network asking for an IP, and the router at 192.168.1.1 responds using the 4-step DHCP DORA handshake: Discover (client asks), Offer (router proposes 192.168.1.3), Request (client accepts 192.168.1.3), and Acknowledge (router confirms the lease along with Subnet Mask 255.255.255.0, Default Gateway 192.168.1.1, and DNS).",
        exampleTitle: "DHCP DORA Flow on 192.168.1.0/24",
        exampleCode: `1. Discover : Laptop (0.0.0.0) -> Broadcast (255.255.255.255): "Anyone a DHCP server?"
2. Offer    : Router (192.168.1.1) -> Laptop: "Take 192.168.1.3/24 for 24h?"
3. Request  : Laptop -> Broadcast: "Yes! I'll take 192.168.1.3."
4. Ack      : Router (192.168.1.1) -> Laptop: "Confirmed. Gateway=192.168.1.1, DNS=1.1.1.1"`,
      },
    ],
    keyTakeaway:
      "IP addresses (32-bit, assigned by DHCP) identify where you sit on the network hierarchy; MAC addresses (48-bit, OUI + NIC ID) identify the local network interface—and can be spoofed in software.",
    relatedGlossarySlugs: ["ip-address", "mac-address", "dhcp", "spoofing"],
    relatedCaseSlugs: ["operation-flightnight-slack-c2"],
    quiz: [
      {
        id: "1-2-q1",
        question: "How many bits are in an IPv4 address vs. a MAC address?",
        options: [
          "IPv4 is 16 bits; MAC is 32 bits",
          "IPv4 is 32 bits (4 octets); MAC is 48 bits (6 hex bytes)",
          "IPv4 is 48 bits; MAC is 64 bits",
          "Both IPv4 and MAC addresses are 32 bits",
        ],
        correctIndex: 1,
        explanation:
          "IPv4 uses four 8-bit octets (32 bits total), whereas a MAC address uses six 8-bit hex bytes (48 bits total: 24-bit OUI + 24-bit NIC ID).",
      },
      {
        id: "1-2-q2",
        question: "What does the first 24 bits (first 3 bytes) of a MAC address represent?",
        options: [
          "The user's current Wi-Fi subnet mask",
          "The Organizationally Unique Identifier (OUI) of the hardware vendor",
          "The DHCP lease expiration timestamp",
          "The TCP destination port number",
        ],
        correctIndex: 1,
        explanation:
          "The first 24 bits are the OUI assigned to the manufacturer (e.g., Apple, Intel, Cisco), and the last 24 bits are the device-specific NIC identifier.",
      },
      {
        id: "1-2-q3",
        question:
          "Why is a router's 'MAC Allowlist' weak as a standalone security control?",
        options: [
          "Because MAC addresses expire every 24 hours",
          "Because MAC addresses are visible on the local network and easily spoofed in software",
          "Because MAC addresses cannot pass through HTTPS",
          "Because DHCP blocks MAC addresses by default",
        ],
        correctIndex: 1,
        explanation:
          "An attacker on Wi-Fi can sniff a legitimate device's MAC address and configure their own network adapter to spoof that exact MAC.",
      },
    ],
  },
  {
    slug: "cidr-and-subnet-masks",
    number: "1.3",
    title: "CIDR Notation, Subnet Masks & Bitwise AND Math",
    subtitle:
      "Decode /24, /16, and 0.0.0.0/0, and see how your OS uses bitwise AND to decide whether an IP is inside your LAN or across the internet.",
    readTime: "7 min read",
    hook: "Why does your home router use 255.255.255.0 (/24), why do cloud firewalls warn against 0.0.0.0/0, and how does your laptop instantly know 192.168.1.3 is local while 10.0.0.1 is remote?",
    labId: "subnet-bitwise",
    labTitle: "Interactive Subnet & Bitwise AND Calculator",
    labSubtitle:
      "Test any two IPv4 addresses against /24 or /16, inspect the bit-by-bit AND operation, and see whether your OS uses direct ARP or the Default Gateway.",
    analogy: {
      title: "City Pin Code vs. House Number",
      body: "An IP address is like a full postal line: 'Sector-14, House-3'. The subnet mask (255.255.255.0) is a highlighter that marks which part is the neighborhood name ('192.168.1') and which part is the house number ('.3'). If two houses share the same highlighted neighborhood, you can walk over directly; otherwise you must mail it through the post office (Default Gateway).",
    },
    jargonDecoder: [
      {
        term: "What is a Subnet Mask?",
        plainEnglish:
          "A 32-bit filter (like 255.255.255.0) where leading 1-bits lock the Network ID and trailing 0-bits leave room for Host IDs.",
      },
      {
        term: "What is CIDR (/24, /16, /0)?",
        plainEnglish:
          "Classless Inter-Domain Routing shorthand—the slash number simply counts how many leading 1-bits are in the subnet mask (e.g., /24 means twenty-four 1s).",
      },
      {
        term: "What is Bitwise AND (&)?",
        plainEnglish:
          "A binary rule comparing two bits: 1 AND 1 = 1, while anything paired with 0 becomes 0. Applying AND between an IP and mask strips away the host portion to reveal the Network ID.",
      },
      {
        term: "What does 0.0.0.0/0 mean?",
        plainEnglish:
          "Zero locked network bits—meaning ALL 4.3 billion IPv4 addresses on the entire public internet. Great for a default outbound route; dangerous in an inbound firewall rule.",
      },
    ],
    sections: [
      {
        heading: "1. /24 vs. /16 vs. 0.0.0.0/0 at a Glance",
        body: "In /24 (mask 255.255.255.0), the first 24 bits (3 octets) define the network, leaving 8 bits (2^8 = 256 addresses, 254 usable after network .0 and broadcast .255) for hosts. In /16 (mask 255.255.0.0), the first 16 bits define the network, leaving 16 bits (2^16 = 65,536 addresses) for hosts. And in 0.0.0.0/0, 0 bits are locked—matching every IPv4 address on earth.",
        exampleTitle: "Common CIDR Sizes",
        exampleCode: `/24 -> Mask 255.255.255.0 -> 11111111.11111111.11111111.00000000 -> 256 IPs (254 usable)
/16 -> Mask 255.255.0.0   -> 11111111.11111111.00000000.00000000 -> 65,536 IPs
/0  -> Mask 0.0.0.0       -> 00000000.00000000.00000000.00000000 -> All 4.3B IPs`,
      },
      {
        heading: "2. Step-by-Step Bitwise AND Example",
        body: "When your laptop (192.168.1.3/24) wants to reach 10.0.0.1, it runs a bitwise AND on BOTH IPs with its subnet mask 255.255.255.0. For 192.168.1.3 & 255.255.255.0, the first three octets stay 192.168.1 and the last octet becomes 0 → Network ID 192.168.1.0. For 10.0.0.1 & 255.255.255.0, the result is 10.0.0.0. Because 192.168.1.0 does not equal 10.0.0.0, your OS immediately knows 10.0.0.1 lives outside your local network!",
        exampleTitle: "Bitwise AND Comparison",
        exampleCode: `My IP    : 192.168.1.3   (11000000.10101000.00000001.00000011)
Mask /24 : 255.255.255.0 (11111111.11111111.11111111.00000000)
AND Res  : 192.168.1.0   (My Network ID)

Target   : 10.0.0.1      (00001010.00000000.00000000.00000001)
Mask /24 : 255.255.255.0 (11111111.11111111.11111111.00000000)
AND Res  : 10.0.0.0      (Different Network -> Send via Default Gateway!)`,
        highlight:
          "Security tie-in: Exposing SSH (port 22) or a Jenkins CI server to 0.0.0.0/0 in a firewall means every scanner on the public internet can knock on that port.",
      },
    ],
    keyTakeaway:
      "A subnet mask isn't magic—your OS literally runs bitwise AND on Source IP and Target IP to test if they share the same Network ID.",
    relatedGlossarySlugs: ["cidr-subnetting", "nat", "vlan", "network-segmentation"],
    relatedCaseSlugs: ["french-supermarkets-ot-defrost", "minnesota-water-plc-ot-attack"],
    quiz: [
      {
        id: "1-3-q1",
        question: "How many total IPv4 addresses are inside a /24 subnet (255.255.255.0)?",
        options: ["16 addresses", "256 addresses (254 usable hosts)", "1,024 addresses", "65,536 addresses"],
        correctIndex: 1,
        explanation:
          "A /24 leaves 8 host bits (32 - 24 = 8), giving 2^8 = 256 total addresses (254 usable after reserving the .0 network ID and .255 broadcast).",
      },
      {
        id: "1-3-q2",
        question: "What is the result of 192.168.1.3 bitwise AND 255.255.255.0?",
        options: ["192.168.1.3", "192.168.1.0", "192.168.0.0", "255.255.255.3"],
        correctIndex: 1,
        explanation:
          "Each 255 octet (11111111) preserves the original bits, while the 0 octet (00000000) zeroes out the .3 host part, yielding 192.168.1.0.",
      },
      {
        id: "1-3-q3",
        question: "What does allowing 0.0.0.0/0 in a cloud firewall rule mean?",
        options: [
          "Only localhost (127.0.0.1) can connect",
          "Traffic is blocked completely",
          "Every IPv4 address on the public internet is matched",
          "Only devices on the same /24 Wi-Fi can connect",
        ],
        correctIndex: 2,
        explanation:
          "0.0.0.0/0 has zero locked network bits, so it matches every single IPv4 address on the internet.",
      },
    ],
  },
  {
    slug: "default-gateways-and-arp",
    number: "1.4",
    title: "Default Gateways, Routing & ARP in 3D",
    subtitle:
      "Watch how ARP resolves MAC addresses inside a subnet versus how a Default Gateway router bridges two separate networks.",
    readTime: "7 min read",
    hook: "Ethernet switches only read MAC addresses, while the internet routes by IP addresses. Who bridges that gap—and why does Host A1 sometimes yell to everyone on the LAN before sending a packet?",
    labId: "gateway-arp-3d",
    labTitle: "Interactive 3D Gateway & ARP Lab",
    labSubtitle:
      "Orbit around Network A (192.168.1.0/24) and Network B (192.168.2.0/24) joined by a central Router Gateway, trigger both scenarios, and inspect live ARP tables.",
    analogy: {
      title: "Shouting Across the Room vs. Using the Building Receptionist",
      body: "If Host A1 wants to hand a note to Host A3 in the same office room (192.168.1.0/24), A1 shouts 'Who has 192.168.1.3? Tell me your desk badge (MAC)!' (ARP Broadcast). But if A1 needs to reach Host B3 in another building (192.168.2.0/24), shouting won't reach through walls—so A1 addresses the outside of the folder to the room's exit receptionist (Default Gateway 192.168.1.50), who forwards it across to Network B.",
    },
    jargonDecoder: [
      {
        term: "What is ARP (Address Resolution Protocol)?",
        plainEnglish:
          "A local broadcast helper that asks 'Who owns IP 192.168.1.3?' so your computer can learn the target's 48-bit MAC address and store it in an ARP cache table.",
      },
      {
        term: "What is a Default Gateway?",
        plainEnglish:
          "Your local router interface (like 192.168.1.50) where your device sends any packet destined for a different subnet.",
      },
      {
        term: "Why do MACs change per hop while IPs stay?",
        plainEnglish:
          "Source/Dest IP stays Host A1 → Host B3 end-to-end, but the Ethernet Frame's MAC addresses get rewritten at every router hop along the path.",
      },
    ],
    sections: [
      {
        heading: "1. Scenario A — Sending Inside the Same Subnet (ARP Broadcast)",
        body: "Suppose Host A1 (192.168.1.10) on Network A (192.168.1.0/24) wants to reach Host A3 (192.168.1.30). Bitwise AND confirms both live on 192.168.1.0. Because A1 doesn't know A3's MAC address yet, A1 broadcasts an ARP Request to ff:ff:ff:ff:ff:ff: 'Who has 192.168.1.30?'. Only Host A3 replies with its MAC (aa:bb:cc:00:01:30). Host A1 saves that mapping in its ARP cache and sends the Ethernet frame directly to A3.",
        exampleTitle: "Host A1 ARP Cache Entry",
        exampleCode: `IP Address      HW Address (MAC)     Interface
192.168.1.30    aa:bb:cc:00:01:30    eth0 (direct peer on Network A)`,
      },
      {
        heading: "2. Scenario B — Crossing Subnets via the Default Gateway",
        body: "Now Host A1 (192.168.1.10) wants to reach Host B3 (192.168.2.30) on Network B (192.168.2.0/24). Bitwise AND shows 192.168.2.30 is on a different subnet—ARP broadcasts CANNOT cross a router! So A1 looks up the MAC of its Default Gateway (Router interface eth0 at 192.168.1.50), keeps Destination IP = 192.168.2.30 inside the IP Packet, and stamps Destination MAC = Router's 192.168.1.50 MAC. The Router strips the Network A frame, checks its routing table, ARPs for Host B3 from its Network B interface (192.168.2.50), and delivers the packet.",
        highlight:
          "Security warning: Because ARP has zero built-in authentication, an attacker on the same Wi-Fi can send fake ARP replies claiming 'I am 192.168.1.50 (the Gateway)'—known as ARP Spoofing / Man-in-the-Middle!",
      },
    ],
    keyTakeaway:
      "ARP resolves IPs to MACs only inside your local subnet; for every other network, your packet rides an Ethernet frame addressed to your Default Gateway's MAC.",
    relatedGlossarySlugs: ["arp", "gateway", "router-vs-switch", "mitm"],
    relatedCaseSlugs: ["minnesota-water-plc-ot-attack", "brontoo-cedge-jenkins-ransomware"],
    quiz: [
      {
        id: "1-4-q1",
        question:
          "Host A1 (192.168.1.10/24) sends a packet to Host B3 (192.168.2.30/24). What Destination MAC address does Host A1 put on the outgoing Ethernet frame?",
        options: [
          "Host B3's MAC address directly",
          "The Default Gateway's MAC address (192.168.1.50)",
          "0.0.0.0",
          "The DNS server's port 53",
        ],
        correctIndex: 1,
        explanation:
          "Because Host B3 is on a different subnet (192.168.2.0/24), A1 cannot ARP across the router and must send the frame to its Default Gateway's MAC (192.168.1.50).",
      },
      {
        id: "1-4-q2",
        question: "What does an ARP Request ask on a local network?",
        options: [
          "'Which website matches this IP address?'",
          "'Who has this IPv4 address? Tell me your MAC address.'",
          "'Please assign me a new DHCP IP lease.'",
          "'Which TCP ports are open on this server?'",
        ],
        correctIndex: 1,
        explanation:
          "ARP translates a known local IPv4 address into its 48-bit MAC address via a local broadcast.",
      },
      {
        id: "1-4-q3",
        question: "During cross-subnet routing, which address stays unchanged from Host A1 to Host B3?",
        options: [
          "The Ethernet Frame's Destination MAC",
          "The IP Packet's Source and Destination IP addresses",
          "The Switch's local port number",
          "The ARP broadcast flag",
        ],
        correctIndex: 1,
        explanation:
          "Unless NAT rewrites it, the IP Packet keeps Source IP (A1) and Destination IP (B3) end-to-end, while the router rewrites the local MAC addresses at each hop.",
      },
    ],
  },
  {
    slug: "osi-tcpip-and-netcat",
    number: "1.5",
    title: "OSI 7 Layers vs. TCP/IP 5 Layers & Netcat (nc)",
    subtitle:
      "Connect theory to real terminal commands: map OSI vs. TCP/IP models and probe open ports and service banners using Netcat.",
    readTime: "6 min read",
    hook: "Every cybersecurity interview asks about the 7-layer OSI model, yet real operating systems run the 5-layer TCP/IP stack. Let's map both side-by-side—and test live TCP sockets yourself using Netcat (nc).",
    labId: "osi-netcat",
    labTitle: "Interactive OSI vs. TCP/IP Explorer & Netcat Playground",
    labSubtitle:
      "Click any layer to compare OSI and TCP/IP data units, then run simulated Netcat (nc) commands to probe ports and grab service banners.",
    analogy: {
      title: "Blueprint vs. Real House + Knocking on Doors",
      body: "The 7-layer OSI model is like an architect's detailed textbook blueprint, while the 5-layer TCP/IP model is how real houses are wired (combining the top 3 software layers into one Application layer). Running Netcat (nc -zv 10.0.0.1 443) is like walking up to a building and knocking on door #443 to see if someone answers—and reading the nameplate they hand back (banner grabbing).",
    },
    jargonDecoder: [
      {
        term: "What is the OSI Model?",
        plainEnglish:
          "A 7-layer conceptual reference model: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical.",
      },
      {
        term: "What is the TCP/IP 5-Layer Model?",
        plainEnglish:
          "The practical model used by real OS kernels: it merges OSI Layers 7–5 into a single Application Layer, keeping Transport, Network, Data Link, and Physical.",
      },
      {
        term: "What is Netcat (nc)?",
        plainEnglish:
          "The 'Swiss Army knife' of networking—a tiny command-line tool that opens raw TCP or UDP connections to check ports, listen on ports, or grab service banners.",
      },
      {
        term: "What is Banner Grabbing?",
        plainEnglish:
          "Connecting to an open port (like port 22 SSH or port 80 HTTP) to read the welcome text revealing the exact software and version running there.",
      },
    ],
    sections: [
      {
        heading: "1. Mapping OSI 7 Layers to TCP/IP 5 Layers",
        body: "In real browsers and servers, HTTP, TLS, and session handling live together inside user-space code—so the TCP/IP model combines OSI Layers 7 (Application), 6 (Presentation), and 5 (Session) into one Application Layer (Data). Below that, both models align one-to-one: Layer 4 Transport (TCP Segments / UDP Datagrams), Layer 3 Network (IP Packets), Layer 2 Data Link (Ethernet/Wi-Fi Frames), and Layer 1 Physical (Bits).",
        exampleTitle: "Protocol Data Units (PDUs)",
        exampleCode: `OSI 7–5 -> TCP/IP Application : Data (HTTP, DNS, SSH)
OSI 4   -> TCP/IP Transport   : Segment (TCP) / Datagram (UDP)
OSI 3   -> TCP/IP Network     : Packet (IP, ICMP)
OSI 2   -> TCP/IP Data Link   : Frame (Ethernet, ARP, MAC)
OSI 1   -> TCP/IP Physical    : Bits (Radio, Voltage, Light)`,
      },
      {
        heading: "2. Practical Netcat (nc) & Why Exposed Ports Matter",
        body: "Security engineers and attackers both use Netcat to inspect what services a server exposes. Running nc -zv 10.0.0.1 443 performs a zero-I/O verbose port scan to test whether TCP port 443 is open. Running nc -l -p 4444 starts a listener on port 4444. Why does this matter for defense? Remember the Brontoo/C-EDGE Jenkins incident: leaving internal ports (like SSH port 22 or Jenkins CLI) open to 0.0.0.0/0 lets anyone on the internet probe your banners, spot outdated versions, and launch exploits.",
        exampleTitle: "Essential Netcat Commands",
        exampleCode: `# Check if HTTPS (443) is open without sending data (-z = scan, -v = verbose)
nc -zv 10.0.0.1 443

# Probe SSH (22) and read its banner
nc -nv 10.0.0.1 22

# Start a local TCP listener on port 4444
nc -l -p 4444`,
        highlight:
          "Security takeaway: Every open port is a running program waiting for input—close unused ports and restrict admin ports (22, 3389, 8080) behind a Zero-Trust VPN.",
      },
    ],
    keyTakeaway:
      "Map attacks by layer (HTTP at Application, Ports/SYN at Transport, Routing at Network, ARP at Data Link) and never leave unnecessary TCP/UDP ports exposed to the internet.",
    relatedGlossarySlugs: ["osi-model", "nmap", "firewall", "wireshark"],
    relatedCaseSlugs: ["brontoo-cedge-jenkins-ransomware", "oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "1-5-q1",
        question:
          "How does the practical TCP/IP 5-layer model simplify the 7-layer OSI model?",
        options: [
          "It removes the Physical layer completely",
          "It combines OSI Layers 7, 6, and 5 (Application, Presentation, Session) into one Application layer",
          "It merges IP Packets and TCP Segments into one layer",
          "It replaces MAC addresses with DNS names",
        ],
        correctIndex: 1,
        explanation:
          "TCP/IP merges Application, Presentation, and Session into one Application layer while keeping Transport, Network, Data Link, and Physical.",
      },
      {
        id: "1-5-q2",
        question: "What does the command nc -zv 10.0.0.1 443 do?",
        options: [
          "Starts a server listening on port 443",
          "Tests if TCP port 443 on 10.0.0.1 is open without sending payload data (-z) and prints verbose output (-v)",
          "Encrypts files using zip compression",
          "Flushes the local ARP cache",
        ],
        correctIndex: 1,
        explanation:
          "In Netcat, -z performs zero-I/O port scanning (connects and disconnects cleanly) and -v prints verbose connection status.",
      },
      {
        id: "1-5-q3",
        question: "Why do defenders minimize exposed ports on public servers?",
        options: [
          "Each open port exposes a listening service that attackers can banner-grab and exploit",
          "Open ports slow down the CPU's clock speed",
          "TCP only allows 10 ports per computer",
          "Closed ports hide the server's MAC address on the public internet",
        ],
        correctIndex: 0,
        explanation:
          "Every open port maps to a live service; restricting admin ports like SSH (22) or Jenkins behind VPNs shrinks the attack surface.",
      },
    ],
  },
  {
    slug: "routing-switches-and-nat",
    number: "1.6",
    title: "Routing in Action: Switches, Multi-Hop Routers & NAT",
    subtitle:
      "See how packets travel inside one LAN, across two local networks, and across the internet to an AWS EC2 server—and what changes at every single hop.",
    readTime: "8 min read",
    hook: "When your frontend laptop sends an API request to an AWS EC2 server across the globe, your laptop has no idea where that EC2 machine physically sits. Watch how switches, routers, ARP tables, and NAT work together hop-by-hop.",
    labId: "routing-nat",
    labTitle: "Interactive Multi-Hop Routing & NAT Simulator",
    labSubtitle:
      "Step through all 3 routing scenarios (A → D on one switch, C → X across subnets, and C → AWS EC2 over the internet with NAT) and watch IP vs. MAC headers update per hop.",
    analogy: {
      title: "Local Building Courier vs. City Postal Hubs & Reception Forwarding",
      body: "Sending a file inside one office uses a floor courier (Switch) who knows which desk holds each badge (MAC). Sending a package to another city passes through regional post offices (Routers) that stamp a fresh courier tag for the next truck (new MAC per hop) while keeping the final city address (Destination IP) untouched—and your office reception (NAT) puts the building's public return address on outgoing mail because internal desk numbers mean nothing outside.",
    },
    jargonDecoder: [
      {
        term: "What is Routing?",
        plainEnglish:
          "Moving a packet from a source device to a destination across one or more hops—using Switches inside a local network and Routers between different networks.",
      },
      {
        term: "Router (Layer 3) vs. Switch (Layer 2)",
        plainEnglish:
          "A Switch reads Ethernet Frames (Layer 2 MAC addresses) to forward traffic directly between physical ports. A Router unwraps the IP Packet (Layer 3 IP addresses) to decide which network to hop to next.",
      },
      {
        term: "What is Unicast vs. Broadcast?",
        plainEnglish:
          "A Broadcast sends a copy to every port on the switch (like an ARP Request asking 'Who has 10.0.0.5?'). Once the switch learns which port holds each MAC, it sends traffic Unicast—straight to that one port only.",
      },
      {
        term: "What is NAT (Network Address Translation)?",
        plainEnglish:
          "When your home router swaps your private LAN IP (like 10.0.0.4) for its public internet IP (like 23.4.5.6) plus a tracked port number so replies from servers like AWS EC2 can find their way back to your laptop.",
      },
    ],
    sections: [
      {
        heading: "1. Network Setup: Switches, Routers, Private LANs & AWS",
        body: "Imagine Network 1 (10.0.0.0/24) containing Laptops A (10.0.0.3), C (10.0.0.4), and D (10.0.0.5) all plugged into a Switch, plus a Router connected to both Network 1 (10.0.0.1) and Network 2 (192.168.1.1, where Laptop X sits at 192.168.1.5). That Router also has a Public IP facing the Internet (23.4.5.6), which links through ISP routers (Router P and Router Q) to an AWS Data Center router and your backend EC2 instance (3.4.5.6). Note: a standalone Switch works strictly at Layer 2 using MAC addresses, whereas a home Wi-Fi router often includes built-in switch ports plus Layer 3 routing.",
        highlight:
          "Core rule: When a device plugs into a Switch port, the Switch immediately learns which MAC address lives on that physical port—so later replies go straight to that single port instead of flooding everyone.",
      },
      {
        heading: "2. Scenario 1 — Same Network (Laptop A → Laptop D)",
        body: "Laptop A (10.0.0.3) wants to send a frame to Laptop D (10.0.0.5). First, A applies its subnet mask and confirms 10.0.0.5 is inside Network 1. Because A does not know D's MAC address yet, A creates an ARP Request asking 'Who has 10.0.0.5?' and broadcasts it to the Switch. The Switch forwards the broadcast out to every connected port (B, C, D, and Router). As soon as D receives the ARP Request, D spots A's IP and MAC inside it and caches A's MAC in D's own ARP table to avoid asking later! Then D sends a unicast ARP Reply ('10.0.0.5 is at D's MAC') back through the Switch—and because the Switch already knows A sits on Port A, it sends the reply straight to A only. A saves D's MAC in its ARP table, stamps D's MAC onto the Ethernet Frame, and sends the packet directly through the Switch to Port D.",
        exampleTitle: "Scenario 1 Header & ARP Flow (10.0.0.3 → 10.0.0.5)",
        exampleCode: `1. Subnet Check : 10.0.0.5 is in Network 1 (same LAN as 10.0.0.3)
2. ARP Request  : A broadcasts "Who has 10.0.0.5?" → Switch floods all ports
3. ARP Cache    : D learns A's MAC; D sends unicast ARP Reply → Switch forwards only to Port A
4. Delivery     : [Src IP 10.0.0.3 | Dest IP 10.0.0.5] + [Src MAC A | Dest MAC D] → Port D`,
      },
      {
        heading: "3. Scenario 2 — Different Networks (Laptop C → Laptop X)",
        body: "Now Laptop C (10.0.0.4) wants to reach Laptop X (192.168.1.5) in Network 2. Subnet math proves 192.168.1.5 is NOT in Network 1, so C falls back to its pre-configured Default Gateway (10.0.0.1). C sends an ARP Request for 10.0.0.1, gets the Router's MAC, and builds a frame with Destination IP = 192.168.1.5 and Destination MAC = Default Gateway's MAC. The Switch forwards that frame out Port R to the Router. The Router sees its own MAC, strips the Ethernet Frame, inspects Destination IP 192.168.1.5, and applies subnet masks to see it belongs to Network 2. Because the Router doesn't know X's MAC yet, it sends an ARP Request on Network 2 ('Who has 192.168.1.5?'), receives X's MAC, replaces the Destination MAC with X's MAC (and Source MAC with the Router's Network 2 MAC), and delivers the frame to X.",
        highlight:
          "Notice what stayed the same and what changed: Destination IP (192.168.1.5) NEVER changed from start to finish, while the Frame's MAC addresses changed at every single hop!",
      },
      {
        heading: "4. Scenario 3 — Over the Internet & NAT (Laptop C → AWS EC2)",
        body: "Finally, Laptop C (10.0.0.4) sends an API request to an AWS EC2 server at 3.4.5.6. C sees 3.4.5.6 is outside Network 1, pulls the Router's MAC straight from C's cached ARP table (no new ARP needed!), and sends the frame to the Router. The Router checks its routing tables and sees 3.4.5.6 is in neither Network 1 nor Network 2—it must go out to the Internet (ISP). Wait: 10.0.0.4 is a PRIVATE IP that no router on the public internet knows how to reach back! So before sending, the Home Router performs NAT: it replaces Source IP 10.0.0.4 with its own Public IP (say 23.4.5.6) and maps C's port (3000) to a unique public port (say 54362) inside a NAT translation table. Then at each hop—Home Router → ISP Router P → ISP Router Q → AWS Router → EC2—every router strips the old Frame, keeps Dest IP = 3.4.5.6, resolves the next router's MAC via ARP, and attaches fresh Source/Dest MACs. When EC2 replies to 23.4.5.6:54362, the Home Router checks its NAT table, swaps Destination IP back to 10.0.0.4 and port 3000, and hands the reply straight to Laptop C.",
        exampleTitle: "Home Router NAT Translation Table",
        exampleCode: `Private LAN Side         Public Internet Side (NAT)
10.0.0.4 : 3000    <-->  23.4.5.6 : 54362
(Reply from EC2 3.4.5.6 arrives at 23.4.5.6:54362 → Router forwards to 10.0.0.4:3000)`,
      },
    ],
    keyTakeaway:
      "Destination IP stays fixed end-to-end across the internet, MAC addresses are rewritten at every single router hop, and NAT translates your private LAN IP into your router's public IP.",
    relatedGlossarySlugs: ["router-vs-switch", "nat", "arp", "gateway"],
    relatedCaseSlugs: ["minnesota-water-plc-ot-attack", "french-supermarkets-ot-defrost"],
    quiz: [
      {
        id: "1-6-q1",
        question:
          "What is the main difference between how a Layer 2 Switch and a Layer 3 Router forward traffic?",
        options: [
          "A Switch reads IP addresses; a Router reads MAC addresses",
          "A Switch forwards Ethernet Frames using MAC addresses and physical ports; a Router reads IP Packets to route between different networks",
          "A Switch only works over Wi-Fi; a Router only works over fiber",
          "Both Switches and Routers ignore MAC addresses completely",
        ],
        correctIndex: 1,
        explanation:
          "Switches operate at Layer 2 (MAC addresses mapped to switch ports), whereas Routers operate at Layer 3 (inspecting IP addresses to forward across networks).",
      },
      {
        id: "1-6-q2",
        question:
          "As a packet hops across 4 routers from your home to an AWS EC2 server, what changes at every router hop?",
        options: [
          "The Destination IP address changes at every hop",
          "The Ethernet Frame's Source and Destination MAC addresses are rewritten at every hop",
          "The HTTP URL path changes at every hop",
          "Nothing changes inside the Ethernet Frame",
        ],
        correctIndex: 1,
        explanation:
          "MAC addresses only matter for the local next hop, so every router strips the old frame and stamps fresh Source/Destination MACs while Destination IP stays the same.",
      },
      {
        id: "1-6-q3",
        question:
          "Why does your home router replace your laptop's private IP (10.0.0.4) with its public IP using NAT before sending packets to AWS EC2?",
        options: [
          "Because public internet routers cannot route replies back to private LAN IPs like 10.0.0.4",
          "Because AWS EC2 blocks all IPv4 addresses starting with 10",
          "To convert TCP packets into UDP packets automatically",
          "To permanently change your laptop's factory MAC address",
        ],
        correctIndex: 0,
        explanation:
          "Private IPs are hidden behind your home router. NAT swaps in the router's public IP + tracked port so EC2's response can reach your router and be mapped back to 10.0.0.4.",
      },
    ],
  },
  {
    slug: "icmp-ping-and-traceroute",
    number: "1.7",
    title: "ICMP, Ping & How Traceroute Maps the Internet",
    subtitle:
      "Learn how Layer 3 ICMP reports network errors, how ping measures round-trip time, why TTL stops infinite loops, and why traceroute prints * * *.",
    readTime: "7 min read",
    hook: "Have you ever run ping google.com or seen * * * in traceroute output and wondered what is happening under the hood? Both utilities cleverly exploit one Layer 3 helper protocol: ICMP and its Time-to-Live (TTL) counter.",
    labId: "icmp-traceroute",
    labTitle: "Interactive Ping & Traceroute (TTL) Simulator",
    labSubtitle:
      "Run simulated ping, ping -m 1 (TTL=1), unreachable-host tests, and full traceroute hops—including seeing why * * * appears when a router blocks ICMP.",
    analogy: {
      title: "Sonar Echoes & Delivery Trucks With a Hop Countdown Sticker",
      body: "Running ping is like shouting 'Hello?' into a canyon and timing how many milliseconds until the echo comes back. Every packet also carries a 'Max Hops Left' sticker called TTL (Time to Live). Each post office reduces that number by 1—and if it hits 0 before delivery, that post office throws the letter away and mails a 'Sticker Expired at Post Office #3' postcard back to you. Traceroute intentionally sets stickers to 1, then 2, then 3 so every post office along the route mails back its return address!",
    },
    jargonDecoder: [
      {
        term: "What is ICMP?",
        plainEnglish:
          "Internet Control Message Protocol—a Layer 3 (Network Layer) protocol used to report errors and network status (like Host Unreachable or TTL Exceeded). Because it sits at Layer 3 alongside IP, ICMP has NO ports.",
      },
      {
        term: "What is Ping & Round-Trip Time (RTT)?",
        plainEnglish:
          "A command-line tool that sends ICMP Echo Requests and waits for ICMP Echo Replies to check if a server is alive and measure latency in milliseconds (RTT).",
      },
      {
        term: "What is TTL (Time to Live)?",
        plainEnglish:
          "A hop counter inside IP/ICMP packets that stops infinite routing loops. Every router subtracts 1 from TTL; if TTL hits 0, the router drops the packet and sends an ICMP Time-to-Live Exceeded message back.",
      },
      {
        term: "What does * * * mean in Traceroute?",
        plainEnglish:
          "Traceroute sends 3 probes per hop. Three stars (* * *) mean the router at that hop is alive and forwarding packets, but has ICMP replies disabled or blocked by a firewall.",
      },
    ],
    sections: [
      {
        heading: "1. What is ICMP? (Layer 3 Error & Status Messenger)",
        body: "ICMP (Internet Control Message Protocol) lives at Layer 3 (the Network Layer), right next to IP. Unlike TCP and UDP (which live at Layer 4 and use port numbers), ICMP does NOT have a concept of ports—it only uses IP addresses to deliver network status and error events. Common real-world ICMP messages include: Host Unreachable (a router sees the target IP does not exist), Port Unreachable (the server exists, but nothing is listening on the requested port), and Time-to-Live Exceeded (the packet ran out of hops).",
      },
      {
        heading: "2. How Ping Uses ICMP Echo Request & Echo Reply",
        body: "When you run ping google.com, your computer first performs a DNS lookup to get Google's IP (say 60.0.0.1). Next, ping builds an IP packet carrying an ICMP Echo Request (with Source IP = your laptop, Destination IP = 60.0.0.1) and sends one per second (icmp_seq=1, 2, 3...). When google.com receives it, it generates an ICMP Echo Reply flipping Source IP = 60.0.0.1 and Destination IP = your laptop. The total time from sending the request to receiving the reply is your Round-Trip Time (RTT)—for example, 8 ms. If the destination host does not exist, an upstream router drops the packet and returns an ICMP Host Unreachable message with its own router IP as Source IP.",
        exampleTitle: "Sample Ping Output",
        exampleCode: `$ ping google.com
PING google.com (60.0.0.1): 56 data bytes
64 bytes from 60.0.0.1: icmp_seq=0 ttl=57 time=8.4 ms
64 bytes from 60.0.0.1: icmp_seq=1 ttl=57 time=8.1 ms`,
      },
      {
        heading: "3. Stopping Infinite Loops with TTL (Time to Live)",
        body: "Imagine Router 1 forwards a packet to Router 2, which forwards it to Router 3, which accidentally forwards it back to Router 2—trapping the packet in an infinite routing loop forever. To prevent the internet from choking on looping packets, every packet carries a TTL number (say 64 or 99). Each router that touches the packet decrements TTL by 1. The moment TTL hits 0, that router refuses to forward it further, drops the packet, and sends an ICMP Time-to-Live Exceeded error back to the original sender with that router's IP as Source IP. You can test this yourself on macOS/Linux with ping -m 1 google.com (setting TTL=1): your own home router decrements 1 → 0 and immediately replies Time to live exceeded!",
      },
      {
        heading: "4. How Traceroute Maps Every Hop & Why * * * Appears",
        body: "Traceroute (traceroute google.com on Mac/Linux, tracert google.com on Windows) cleverly abuses TTL to discover every router between you and Google. First it sends 3 probes with TTL=1 → your home router drops them at 0 and returns TTL Exceeded, revealing Hop 1's IP! Next it sends probes with TTL=2 → Hop 1 lowers TTL to 1, and Hop 2 (ISP router) lowers it to 0 and returns its IP! It repeats TTL=3, 4, 5... until probes finally reach google.com, which replies with a normal ICMP Echo Reply instead of an error. What if a hop prints * * *? That router still decrements TTL and forwards traffic normally, but its security policy disables or blocks outgoing ICMP replies—so all 3 probes time out with * * * even though the router is healthy.",
        exampleTitle: "Traceroute TTL Increment Trick",
        exampleCode: `TTL = 1 → Home Router (192.168.1.1) drops → returns TTL Exceeded (Hop 1 discovered!)
TTL = 2 → ISP Router 1 (20.0.0.1) drops   → returns TTL Exceeded (Hop 2 discovered!)
TTL = 3 → Router has ICMP blocked         → prints * * * (3 timed-out probes)
TTL = 4 → google.com (60.0.0.1) reached   → returns ICMP Echo Reply (Done!)`,
      },
    ],
    keyTakeaway:
      "ICMP is the internet's Layer 3 diagnostic messenger—ping times Echo Request/Reply round trips, while traceroute increments TTL from 1 upward to uncover every router hop.",
    relatedGlossarySlugs: ["icmp", "dns", "router-vs-switch", "firewall"],
    relatedCaseSlugs: ["oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "1-7-q1",
        question: "Which OSI/TCP-IP layer does ICMP operate at, and does it use port numbers?",
        options: [
          "Layer 4 (Transport); uses ports 80 and 443",
          "Layer 3 (Network); has NO concept of ports and uses IP addresses directly",
          "Layer 2 (Data Link); uses MAC addresses only",
          "Layer 7 (Application); runs inside HTTP headers",
        ],
        correctIndex: 1,
        explanation:
          "ICMP sits at Layer 3 alongside IP. Unlike TCP or UDP at Layer 4, ICMP has no ports and delivers network status/errors using IP addresses.",
      },
      {
        id: "1-7-q2",
        question: "How does traceroute discover the IP address of Hop #2 on the internet?",
        options: [
          "It asks DNS for a list of all ISP routers",
          "It sends probes with TTL=2 so Hop #2 decrements TTL to 0 and replies with ICMP Time-to-Live Exceeded",
          "It opens an SSH session to every router on port 22",
          "It reads the Ethernet frame's FCS trailer",
        ],
        correctIndex: 1,
        explanation:
          "Traceroute increments TTL starting at 1. On TTL=2, Hop #1 reduces TTL to 1 and Hop #2 reduces it to 0, dropping the probe and returning its IP in a TTL Exceeded message.",
      },
      {
        id: "1-7-q3",
        question: "What does * * * on one line of traceroute output usually mean?",
        options: [
          "The internet cable is physically unplugged",
          "The router at that hop is forwarding traffic, but ICMP replies are blocked or disabled there",
          "All 3 probes were encrypted by HTTPS",
          "Your laptop ran out of private IP addresses",
        ],
        correctIndex: 1,
        explanation:
          "Traceroute sends 3 probes per hop. If a router drops/blocks ICMP error replies for security, all 3 probes time out (* * *) even while normal traffic passes through.",
      },
    ],
  },
  {
    slug: "udp-ports-and-dns-speed",
    number: "1.8",
    title: "UDP, Port Addressing & Why DNS Chooses Speed",
    subtitle:
      "Understand the stateless User Datagram Protocol (UDP), its tiny 8-byte header, how ports route traffic to specific apps, and why DNS, gaming, VPNs, and QUIC run on UDP.",
    readTime: "7 min read",
    hook: "TCP guarantees every byte arrives in order—so why do live Zoom calls, multiplayer games, VPNs, and even DNS choose UDP instead, even though UDP literally drops packets without caring?",
    labId: "udp-playground",
    labTitle: "Interactive UDP Port Router & DNS Trip Comparator",
    labSubtitle:
      "Compare DNS on UDP (2 trips) vs. TCP (11 trips), and watch Source/Destination IPs and Ports swap as Host A (555) talks to Host B's DNS (53) or FastAPI (8000).",
    analogy: {
      title: "Express Postcards vs. Signed Courier Receipts",
      body: "TCP is like sending registered packages that require a phone call first ('Are you home? Sign here, call me back when box 1 arrives'). UDP is like tossing numbered postcards straight into a fast mailbox—no handshake, no delivery receipt, and if one postcard blows away in the wind during a live Zoom call, you keep watching the next frame instead of pausing the whole meeting for 3 seconds.",
    },
    jargonDecoder: [
      {
        term: "What is UDP (User Datagram Protocol)?",
        plainEnglish:
          "A fast, stateless, connectionless Layer 4 (Transport) protocol whose packet unit is a Datagram—with a tiny 8-byte header and zero handshake or retransmission overhead.",
      },
      {
        term: "How do Ports address apps on one machine?",
        plainEnglish:
          "IP and MAC get a packet to your computer; Destination Port (like 3000 for React, 8000 for FastAPI, or 53 for DNS) tells the OS exactly which running app receives that data.",
      },
      {
        term: "What is TCP Meltdown in VPNs?",
        plainEnglish:
          "If a VPN wraps a TCP connection inside another TCP tunnel, both layers try to retransmit and slow down at once during minor packet loss—causing severe stalls. Running VPNs over UDP avoids this.",
      },
      {
        term: "How does QUIC (HTTP/3) use UDP?",
        plainEnglish:
          "QUIC is built on top of UDP to inherit UDP's speed and zero-handshake flexibility, while implementing its own smart reliability and encryption directly inside QUIC.",
      },
    ],
    sections: [
      {
        heading: "1. Layer 4 Ports: Routing Traffic to the Right App",
        body: "IP addresses and MAC addresses carry a packet across the internet right up to your laptop's door. Once it arrives, your laptop might have 100 processes running at the same time—say App A on port 555, a React app on port 3000, and a FastAPI server on port 8000. Transport Layer protocols (TCP, UDP, QUIC) introduce Ports inside their header so the OS knows which process gets the payload. Suppose Host A (192.168.1.1, App A on port 555) sends a UDP Datagram to Host B (10.0.0.1, App X running DNS on port 53). Host B sees Dest IP = 10.0.0.1 and Dest Port = 53, so it hands the data straight to App X. When App X replies, both IPs and Ports flip: Source becomes 10.0.0.1:53 and Destination becomes 192.168.1.1:555!",
        exampleTitle: "Request vs. Reply Header Flip",
        exampleCode: `Request : Src 192.168.1.1 : 555  →  Dest 10.0.0.1 : 53   (reaches App X on port 53)
Reply   : Src 10.0.0.1 : 53      →  Dest 192.168.1.1 : 555 (reaches App A on port 555)`,
      },
      {
        heading: "2. Why UDP Is Fast (Stateless, Connectionless & 8-Byte Header)",
        body: "Before TCP sends a single byte of data, it must complete a 3-way handshake, negotiate window sizes and sequence numbers, save connection state in memory on both machines, acknowledge every chunk, and retransmit lost packets. UDP skips all of that! Its Datagram header is only 8 bytes (Source Port, Destination Port, Length, Checksum). UDP creates the datagram, hands it to IP, and immediately forgets about it—no state stored, no handshake, and no automatic retry if dropped. That makes UDP unreliable on its own, yet dramatically faster with tiny latency.",
      },
      {
        heading: "3. Where UDP Shines: WebRTC, Gaming, Streaming & VPNs",
        body: "Whenever an application prefers real-time speed over recovering an old dropped packet, it chooses UDP: (1) WebRTC powers real-time browser audio and video calls; (2) Multiplayer Games stream player positions and shots instantly without stalling for one dropped frame; (3) Live Video Streaming (Zoom, calls) prefers a brief 1-second micro-glitch over freezing the whole call while waiting to retransmit packet #2; and (4) VPNs like OpenVPN run over UDP because wrapping a TCP packet inside a TCP VPN causes 'TCP Meltdown' when both layers fight over retransmissions.",
      },
      {
        heading: "4. DNS & QUIC: Speed of UDP + App-Level Reliability",
        body: "Wait—if DNS is so critical, why does DNS run on UDP? Look at the trip count! If DNS ran on TCP, every single lookup would need: 3 trips for the TCP 3-way handshake (SYN, SYN-ACK, ACK) + 4 trips for query/ACK/reply/ACK + 4 trips for TCP's 4-way FIN/ACK teardown = 11 network trips! Over UDP, DNS asks 'What is the IP of example.com?' and gets '10.0.0.1' back in just 2 trips! To stay reliable without TCP, DNS stamps each query with an ID (e.g., ID=1) and starts a short timer—if no matching reply arrives before timeout, DNS simply resends the query. Modern QUIC (HTTP/3) uses the exact same trick: built on UDP for speed, with reliability and retransmission implemented inside QUIC itself.",
        exampleTitle: "DNS on TCP (11 Trips) vs. UDP (2 Trips)",
        exampleCode: `TCP DNS : SYN → SYN-ACK → ACK → Query → ACK → Answer → ACK → FIN → ACK → FIN → ACK  (11 trips!)
UDP DNS : Query (ID=1: example.com?) → Answer (ID=1: 10.0.0.1)                        (2 trips!)`,
        highlight:
          "Design lesson: You don't have to accept zero reliability when using UDP—higher-level protocols like DNS and QUIC borrow UDP's speed and add their own lightweight checks.",
      },
    ],
    keyTakeaway:
      "UDP trades guaranteed delivery for raw speed (8-byte header, zero handshake), while Ports pinpoint exact running apps—powering DNS, WebRTC, gaming, VPNs, and QUIC.",
    relatedGlossarySlugs: ["udp", "dns", "quic-http3", "port-and-socket"],
    relatedCaseSlugs: ["operation-flightnight-slack-c2", "polymarket-debugbear-script-hijack"],
    quiz: [
      {
        id: "1-8-q1",
        question: "How large is a UDP Datagram header, and why is UDP faster than TCP?",
        options: [
          "64 bytes; it pre-encrypts every packet with RSA",
          "Only 8 bytes; it is stateless and skips connection handshakes and retransmission tracking",
          "20 bytes; it runs inside Ethernet switches only",
          "128 bytes; it compresses video frames automatically",
        ],
        correctIndex: 1,
        explanation:
          "UDP uses a minimal 8-byte header (ports, length, checksum) and skips handshakes, state tables, and retransmissions—trading reliability for speed.",
      },
      {
        id: "1-8-q2",
        question:
          "When App A on Host A (port 555) queries App X on Host B (port 53), what ports appear on App X's reply?",
        options: [
          "Source Port 555, Destination Port 53",
          "Source Port 53, Destination Port 555",
          "Source Port 80, Destination Port 443",
          "UDP packets do not contain source ports",
        ],
        correctIndex: 1,
        explanation:
          "On the reply, both IP addresses and Port numbers flip: App X replies from Source Port 53 back to App A's Destination Port 555.",
      },
      {
        id: "1-8-q3",
        question: "How many network trips does a standard DNS lookup take over UDP compared to TCP?",
        options: [
          "2 trips over UDP vs. ~11 trips over TCP (including handshake and teardown)",
          "11 trips over UDP vs. 2 trips over TCP",
          "Both take exactly 3 trips",
          "UDP cannot carry DNS traffic",
        ],
        correctIndex: 0,
        explanation:
          "UDP completes a DNS query + answer in 2 trips, avoiding TCP's 3-way handshake and 4-way FIN teardown (~11 total trips), while DNS uses Query IDs + timeouts for reliability.",
      },
    ],
  },
  {
    slug: "udp-datagram-anatomy",
    number: "1.9",
    title: "Anatomy of a UDP Datagram: Header, Ports, Length & Checksum",
    subtitle:
      "Open up the exact 8-byte UDP Datagram layout from the official RFC and see how Source Port, Destination Port, Length, Checksum, and Payload fit together.",
    readTime: "6 min read",
    hook: "In Lesson 1.8 we saw that UDP has only an 8-byte header—and that its official specification (RFC) is just 3 pages long compared to 45 pages for IP. Let's open up a UDP Datagram byte-by-byte to see every single field inside.",
    analogy: {
      title: "A Shipping Box With a 4-Line Label",
      body: "Think of a UDP Datagram as a lightweight shipping box carrying your DNS question or Zoom video frame inside. Taped to the outside is a tiny 4-line sticker (the 8-byte header): From Room # (Source Port), To Room # (Destination Port), Total Box Weight (Length), and a Tamper Seal Code (Checksum) so the receiver knows nobody damaged the box in transit.",
    },
    jargonDecoder: [
      {
        term: "What is an RFC (Request for Comments)?",
        plainEnglish:
          "The official engineering specification documents that define how internet protocols work (RFC 768 defines UDP in just 3 pages!).",
      },
      {
        term: "Why does the wire have no 'rows'?",
        plainEnglish:
          "RFC diagrams draw headers as neat 32-bit-wide stacked rows for readability, but on an actual cable or Wi-Fi signal, a UDP Datagram is sent as one continuous flat stream of bytes.",
      },
      {
        term: "What is the UDP Length Field?",
        plainEnglish:
          "A 16-bit (2-byte) number storing the total byte size of the entire UDP Datagram: the 8-byte Header PLUS the Application Payload Data.",
      },
      {
        term: "What is the UDP Checksum?",
        plainEnglish:
          "A 16-bit (2-byte) integrity fingerprint calculated over the datagram. If a bit flips or an attacker alters a port in flight, the receiver's recalculated checksum won't match and the packet is dropped.",
      },
    ],
    sections: [
      {
        heading: "1. The 8-Byte Header Layout (4 Fields × 2 Bytes Each)",
        body: "A UDP Datagram sits wrapped inside an IP Packet and consists of two parts: an 8-byte Header followed by the Application Payload Data. Inside the header, every single field takes exactly 16 bits (2 bytes): (1) Source Port (bits 0–15 = 2 bytes), (2) Destination Port (bits 16–31 = 2 bytes), (3) Length (2 bytes), and (4) Checksum (2 bytes). Add them up: 2 + 2 + 2 + 2 = 8 bytes total! Note that while textbooks stack these as two 32-bit rows, on the real network wire they flow one after another in a continuous stream of bytes.",
        exampleTitle: "Official UDP Datagram Layout (RFC 768)",
        exampleCode: ` 0                   15 16                   31
+----------------------+----------------------+
|   Source Port (2 B)  | Destination Port (2B)|  ← 4 bytes (32 bits)
+----------------------+----------------------+
|     Length (2 B)     |    Checksum (2 B)    |  ← 4 bytes (32 bits)
+----------------------+----------------------+
|        Application Payload Data ...         |  ← DNS query, RTP audio, QUIC, etc.
+---------------------------------------------+
Total Header = 2 + 2 + 2 + 2 = 8 Bytes (flows as one continuous byte stream on the wire)`,
      },
      {
        heading: "2. Source Port, Destination Port & Total Length",
        body: "The first 2 bytes store the Source Port (where the sending app listens, such as 555) and the next 2 bytes store the Destination Port (where the receiving app listens, such as 53 for DNS). The third 2-byte field is Length—telling the receiver the combined size in bytes of the 8-byte UDP Header PLUS the Application Payload Data carried underneath.",
      },
      {
        heading: "3. How Checksum Detects Corruption (Password Hash Analogy)",
        body: "Think about how a backend checks a password: when you save 'abc123', the database stores its hash; if someone later types 'xyz123', the new hash won't match so login fails. UDP Checksum works the same way for integrity. Before sending, the sender computes a 16-bit Checksum across the UDP datagram (for example with Source Port 555). Suppose in mid-flight an attacker or noisy Wi-Fi link changes Source Port 555 into 4000. When the receiver recomputes the checksum on arrival, the numbers do NOT match—proving the datagram was corrupted, so the receiver immediately drops it.",
        highlight:
          "Remember: A checksum detects accidental corruption (or naive tampering without recomputing the checksum), NOT cryptographic authenticity—for security against attackers, apps layer TLS/DTLS or QUIC encryption on top.",
      },
      {
        heading: "4. The Application Payload Data Field",
        body: "Everything after the 8-byte header is the Data (Payload) field. Because higher-level protocols use UDP as a fast delivery vehicle, this section carries whatever they hand down—such as a DNS question ('What is the IP of example.com?'), multiplayer game player coordinates, RTP audio/video chunks, or encrypted QUIC packets.",
      },
    ],
    keyTakeaway:
      "Every UDP Datagram is simply an 8-byte header (2B Src Port + 2B Dest Port + 2B Length + 2B Checksum) followed by the higher-level app's payload data.",
    relatedGlossarySlugs: ["udp", "dns", "hashing", "packet-sniffing"],
    relatedCaseSlugs: ["operation-flightnight-slack-c2"],
    quiz: [
      {
        id: "1-9-q1",
        question: "Which four fields make up the 8-byte UDP Datagram header?",
        options: [
          "Source IP, Destination IP, TTL, and Protocol",
          "Source Port (2B), Destination Port (2B), Length (2B), and Checksum (2B)",
          "Sequence Number, Acknowledgement Number, Window Size, and SYN Flag",
          "Source MAC, Destination MAC, EtherType, and FCS",
        ],
        correctIndex: 1,
        explanation:
          "UDP's header contains exactly four 16-bit (2-byte) fields: Source Port, Destination Port, Length, and Checksum—totaling 8 bytes.",
      },
      {
        id: "1-9-q2",
        question: "What does the 2-byte Length field inside a UDP Datagram measure?",
        options: [
          "Only the size of the 8-byte UDP header",
          "The total size of the UDP header (8 bytes) plus the Application Payload Data",
          "The number of router hops remaining (TTL)",
          "The length of the Ethernet cable in meters",
        ],
        correctIndex: 1,
        explanation:
          "UDP Length covers the entire datagram: the 8-byte header plus all payload bytes carried for the upper-layer protocol.",
      },
      {
        id: "1-9-q3",
        question:
          "If noise or tampering changes Source Port 555 to 4000 in flight without updating the UDP Checksum, what happens at the receiver?",
        options: [
          "The receiver silently accepts it and guesses the old port",
          "The receiver recalculates the checksum, sees a mismatch, and drops the corrupted datagram",
          "UDP automatically sends an HTTP 404 error",
          "The router rewrites the MAC address to fix the port",
        ],
        correctIndex: 1,
        explanation:
          "Because the recalculated checksum over the altered datagram will not match the Checksum field in the header, the receiver knows it was corrupted and discards it.",
      },
    ],
  },
  {
    slug: "tcp-overview-and-use-cases",
    number: "1.10",
    title: "TCP Overview: Reliability, Ordering & Real-World Use Cases",
    subtitle:
      "Discover how Transmission Control Protocol (TCP) chunks byte streams into segments, guarantees in-order delivery with ACKs, and powers databases, HTTP, Email, FTP, and SSH.",
    readTime: "7 min read",
    hook: "What happens if a database query like DELETE FROM users WHERE id = 10 loses its second half on the network and turns into DELETE FROM users? That catastrophic failure is why critical apps rely on TCP.",
    analogy: {
      title: "Registered Numbered Boxes With Signed Delivery Receipts",
      body: "Imagine shipping a 5-volume encyclopedia across the country. Instead of tossing loose pages into the mail (UDP), TCP packs the pages into 5 numbered boxes (Segments 1 through 5). Even if Box 3 arrives at the destination before Box 1, the receiver waits and lines them back up 1–2–3–4–5—and if Box 4 gets lost on a truck, the receiver notices no receipt arrived and asks you to resend Box 4.",
    },
    jargonDecoder: [
      {
        term: "What is TCP (Transmission Control Protocol)?",
        plainEnglish:
          "A Layer 4 (Transport) protocol that controls data transmission reliably—guaranteeing every byte arrives intact and in the exact order it was sent.",
      },
      {
        term: "What is a TCP Segment?",
        plainEnglish:
          "TCP's unit of data: TCP splits large continuous byte streams (like a SQL query or PDF file) into smaller chunks called Segments before sending them inside IP packets.",
      },
      {
        term: "What is an Acknowledgement (ACK)?",
        plainEnglish:
          "A confirmation message sent back by the receiver saying 'I received Segment #2!' If the sender never gets an ACK for a segment, it automatically retransmits that missing chunk.",
      },
      {
        term: "Stateful vs. Stateless",
        plainEnglish:
          "UDP is stateless (sends and forgets). TCP is stateful: both client and server store connection details like Sequence Numbers and Window Sizes in memory until the connection closes.",
      },
    ],
    sections: [
      {
        heading: "1. Connection-Oriented, Stateful & Port-Addressed",
        body: "Like UDP, TCP sits at Layer 4 and uses Port Numbers to pinpoint which running program on a machine receives incoming data (for example, React on 3000, Express on 8000, or PostgreSQL on 5432). Unlike UDP, TCP is connection-oriented and stateful: before sending any application bytes, client and server establish a connection using a 3-Way Handshake, exchange state like Sequence Numbers and Window Sizes, remember that state on both hosts, and later close cleanly with a 4-Way Termination (FIN/ACK).",
      },
      {
        heading: "2. Chunking, In-Order Reassembly & Retransmission",
        body: "Before sending a large HTTP body or database payload, TCP divides the byte stream into numbered Segments, each wrapped inside its own IP packet. Because internet routers can send different packets along different paths, Segments might arrive out of order—say 3, 4, 2, 1, 5. TCP guarantees ordering: it reassembles them back into 1, 2, 3, 4, 5 before handing data to your app! And if Segment 4 is dropped midway, the receiver only ACKs 1, 2, 3, and 5—so TCP detects the missing Segment 4 and retransmits it until it arrives. All this tracking adds CPU and latency overhead (making TCP slower than UDP), but guarantees zero missing or scrambled data.",
        exampleTitle: "Out-of-Order Arrival & Missing Segment Recovery",
        exampleCode: `Sent Order     : Seg 1 → Seg 2 → Seg 3 → Seg 4 (dropped!) → Seg 5
Arrived at Dst : Seg 3, Seg 4 (missing), Seg 2, Seg 1, Seg 5
TCP Recovery   : Receiver ACKs 1,2,3,5 → Sender retransmits Seg 4 → Reassembled as 1, 2, 3, 4, 5`,
      },
      {
        heading: "3. Critical Use Cases: Databases, HTTP, FTP, Email & SSH",
        body: "Think about a Node.js backend sending DELETE FROM users WHERE id = 10 to a remote PostgreSQL server on port 5432. If UDP sent that in two datagrams and the second datagram ('WHERE id = 10') dropped, the database would receive DELETE FROM users and wipe every user! That is why every reliability-critical protocol runs on TCP: (1) Databases (PostgreSQL :5432, MySQL), (2) HTTP & REST APIs (web servers, Express backends), (3) File Transfers (FTP—PDFs and movies cannot corrupt), (4) Email (SMTP, IMAP, POP3—'Hi Shubham' must not drop 'Shubham'), and (5) SSH (remote shell commands like rm -rf must arrive intact).",
      },
      {
        heading: "4. Port Addressing Example: Express (:8000) → PostgreSQL (:5432)",
        body: "Suppose Host A has App A on 555, Express on 8000, and App C on 3210, while Host B runs PostgreSQL on 5432 (and FastAPI on 8000). When Express sends SELECT * FROM users, the packet carries Src Port 8000 and Dest Port 5432. Host B unpacks the IP packet, sees Dest Port 5432, and routes the query to PostgreSQL—not FastAPI. When PostgreSQL sends user rows back, both IPs and Ports reverse: Src Port becomes 5432 and Dest Port becomes 8000.",
        exampleTitle: "Express ↔ PostgreSQL Port Flip",
        exampleCode: `Query : Src HostA : 8000  →  Dest HostB : 5432  (reaches PostgreSQL)
Reply : Src HostB : 5432  →  Dest HostA : 8000  (returns rows to Express)`,
      },
    ],
    keyTakeaway:
      "Choose UDP when raw speed beats perfection (live calls, gaming, DNS); choose TCP whenever losing or scrambling a single byte would be disastrous (databases, HTTP, FTP, email, SSH).",
    relatedGlossarySlugs: ["tcp-3-way-handshake", "http-https", "ssh", "smtp-imap-pop3"],
    relatedCaseSlugs: ["oracle-ebs-cve-2026-101767-sqli", "brontoo-cedge-jenkins-ransomware"],
    quiz: [
      {
        id: "1-10-q1",
        question:
          "If TCP Segments arrive at the destination in the order 3, 4, 2, 1, 5, what does TCP pass up to the application?",
        options: [
          "3, 4, 2, 1, 5 in arrival order",
          "1, 2, 3, 4, 5 reassembled in exact original order",
          "Only Segment 5 (the latest one)",
          "It drops all 5 segments as corrupted",
        ],
        correctIndex: 1,
        explanation:
          "TCP buffers out-of-order segments using their sequence numbers and delivers them to the application strictly in original 1, 2, 3, 4, 5 order.",
      },
      {
        id: "1-10-q2",
        question: "Why do PostgreSQL, HTTP, SMTP/IMAP, FTP, and SSH all rely on TCP instead of UDP?",
        options: [
          "Because UDP does not support port numbers",
          "Because they require guaranteed, in-order delivery where lost or reordered bytes would corrupt queries, files, emails, or commands",
          "Because TCP has a smaller 8-byte header than UDP",
          "Because switches only understand TCP",
        ],
        correctIndex: 1,
        explanation:
          "Critical operations cannot tolerate dropped commands (e.g., losing the WHERE clause on a SQL DELETE) or corrupted PDFs/emails, so they use TCP's ACKs and retransmission.",
      },
      {
        id: "1-10-q3",
        question: "Why is TCP slightly slower than UDP for simple one-shot messages?",
        options: [
          "Because TCP adds connection-handshake, stateful tracking, ACK, ordering, and retransmission overhead",
          "Because TCP converts every message into analog audio",
          "Because TCP runs at Layer 1 (Physical)",
          "Because TCP cannot travel through home routers",
        ],
        correctIndex: 0,
        explanation:
          "Reliability isn't free: building state via the 3-way handshake, chunking, tracking ACKs, reordering, and closing takes extra packets and processing.",
      },
    ],
  },
  {
    slug: "tcp-three-way-handshake",
    number: "1.11",
    title: "TCP 3-Way Handshake: SYN, SYN-ACK & ACK Explained",
    subtitle:
      "See exactly what happens before your React app sends its first HTTP request to an Express server—and why TCP merges 4 handshake steps into 3.",
    readTime: "6 min read",
    hook: "Why does your browser send three empty packets before a single byte of your login or API request leaves? Walk through SYN, SYN-ACK, and ACK step by step.",
    analogy: {
      title: "The Three-Step Phone Call Greeting",
      body: "Before reading a critical contract over the phone, you first verify both sides can hear clearly: (1) You say: 'Hey, can you hear me? My call ID is 100' (SYN). (2) Your friend replies: 'Yes, I hear you! And can you hear me? My call ID is 500' (SYN-ACK—combining confirmation + their own greeting!). (3) You say: 'Got it, I hear you too—let's talk!' (ACK). Now the actual conversation (HTTP) begins.",
    },
    jargonDecoder: [
      {
        term: "What is a SYN Segment?",
        plainEnglish:
          "Synchronize—the opening empty TCP segment sent by the client containing its starting Sequence Number and Window Size so both sides can sync state.",
      },
      {
        term: "What is SYN-ACK?",
        plainEnglish:
          "An optimization where the server combines two jobs into ONE packet: acknowledging the client's SYN (ACK) AND sending the server's own starting Sequence Number and Window Size (SYN).",
      },
      {
        term: "What is ACK?",
        plainEnglish:
          "Acknowledge—the third and final handshake packet from the client confirming it received the server's SYN information.",
      },
      {
        term: "Why are handshake segments 'empty'?",
        plainEnglish:
          "Their Application Payload section is empty because no HTTP/API data is sent yet—only the TCP header flags, ports, Sequence Number, and Window Size are populated.",
      },
    ],
    sections: [
      {
        heading: "1. Setup: React Client (:8000) Connecting to Express Server (:80)",
        body: "Suppose your React frontend runs on 192.168.1.5 (client port 8000) and wants to send an HTTP request to an Express API on 10.0.0.1 (port 80). Because HTTP runs on top of TCP, your client cannot immediately push HTTP payload bytes—first, both sides must create a TCP connection and sync their starting state (Sequence Numbers and Window Sizes) inside TCP segment headers.",
      },
      {
        heading: "2. Step 1 (SYN) — Client Sends Its Starting State",
        body: "The client initiates the handshake by wrapping an empty TCP segment inside an IP packet (Src 192.168.1.5:8000 → Dest 10.0.0.1:80). The payload is empty because no HTTP data is sent yet, while the TCP header carries the SYN flag, the client's starting Sequence Number, and its Window Size.",
      },
      {
        heading: "3. Step 2 (SYN-ACK) — Server Optimizes 2 Packets Into 1",
        body: "When the server receives the client's SYN, it records the client's Sequence Number and Window Size. Conceptually, the server needs to do two things: (A) send an ACK back ('I noted your info!'), and (B) send its own SYN ('Here is my starting Sequence Number and Window Size—sync with me too!'). Because TCP is smart, instead of wasting two separate packets, the server merges both into a SINGLE optimized TCP segment with both SYN and ACK flags set (SYN-ACK), flipping Src 10.0.0.1:80 → Dest 192.168.1.5:8000 (still with an empty payload).",
      },
      {
        heading: "4. Step 3 (ACK) — Connection Established, Stateful & Ready for HTTP",
        body: "The client receives the server's SYN-ACK, saves the server's Sequence Number and Window Size in local memory, and sends back a final ACK packet confirming 'Got your info too!'. Because it took exactly three requests (SYN → SYN-ACK → ACK), it is called the TCP 3-Way Handshake. Both hosts now persist each other's state in memory (that's why TCP is stateful!), and only now does your React app send the actual HTTP request over the live connection.",
        exampleTitle: "TCP 3-Way Handshake Timeline",
        exampleCode: `1. Client (192.168.1.5:8000) ── SYN (Client Seq, Window; empty data) ──▶ Server (10.0.0.1:80)
2. Client (192.168.1.5:8000) ◀── SYN-ACK (ACKs Client + Server Seq; empty) ── Server (10.0.0.1:80)
3. Client (192.168.1.5:8000) ── ACK (Confirms Server SYN) ────────────────▶ Server (10.0.0.1:80)
   ✓ Connection Established! Real HTTP / API data flows next.`,
        highlight:
          "Security link: In a SYN Flood DDoS attack, attackers send millions of Step 1 SYN packets with fake source IPs and never reply with Step 3 ACK—filling up the server's state memory with half-open connections!",
      },
    ],
    keyTakeaway:
      "SYN → SYN-ACK → ACK lets client and server exchange Sequence Numbers and Window Sizes in 3 packets (not 4) before any HTTP data flows.",
    relatedGlossarySlugs: ["tcp-3-way-handshake", "http-https", "port-and-socket", "wireshark"],
    relatedCaseSlugs: ["oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "1-11-q1",
        question: "Why does the server send SYN-ACK instead of sending two separate ACK and SYN packets?",
        options: [
          "To optimize the handshake by merging the client-SYN acknowledgement and the server's own SYN into one packet",
          "Because TCP packets cannot carry only an ACK flag",
          "To bypass the client's firewall",
          "Because UDP handles the fourth packet",
        ],
        correctIndex: 0,
        explanation:
          "Combining ACK + SYN into a single SYN-ACK segment cuts the handshake from 4 packets down to 3.",
      },
      {
        id: "1-11-q2",
        question: "Why is the payload section empty in SYN and SYN-ACK segments?",
        options: [
          "Because TCP never carries application data",
          "Because the connection is still being established—only TCP header state (Sequence Number, Window Size, flags) is exchanged before HTTP data begins",
          "Because routers strip payload data during handshakes",
          "Because DNS hasn't resolved the IP yet",
        ],
        correctIndex: 1,
        explanation:
          "No HTTP or API payload is sent until the 3-way handshake finishes syncing both endpoints' state.",
      },
      {
        id: "1-11-q3",
        question: "What makes TCP a 'stateful' protocol during and after the 3-way handshake?",
        options: [
          "Both client and server store each other's Sequence Numbers, Window Sizes, and connection status in host memory",
          "TCP stores passwords on disk in /etc/passwd",
          "TCP changes its port number on every packet",
          "Routers save every HTTP body permanently",
        ],
        correctIndex: 0,
        explanation:
          "Unlike stateless UDP, both TCP endpoints retain connection state in memory for the life of the session.",
      },
    ],
  },
  {
    slug: "tcp-four-way-termination",
    number: "1.12",
    title: "TCP 4-Way Termination: FIN, ACK, FIN & ACK Explained",
    subtitle:
      "Learn how client and server gracefully tear down a TCP connection—and why closing takes 4 steps instead of 3.",
    readTime: "5 min read",
    hook: "A TCP connection stores state in memory on both machines, so it cannot stay open forever. Why does opening take 3 steps (SYN, SYN-ACK, ACK), while closing takes 4 steps (FIN, ACK, FIN, ACK)?",
    analogy: {
      title: "Hanging Up a Two-Way Support Call Politely",
      body: "When you finish asking your questions on a phone call, you say: 'I'm done asking things, ready to hang up' (Client FIN). The agent says: 'Got it, I hear you're done—hang on one second while I finish reading out your ticket confirmation!' (Server ACK). Once the agent finishes speaking, they say: 'Okay, I'm completely done too, bye!' (Server FIN), and you reply 'Bye!' (Client ACK) before hanging up.",
    },
    jargonDecoder: [
      {
        term: "What does FIN stand for?",
        plainEnglish:
          "Finish—a TCP header flag sent when one side has no more data to send and wants to close its half of the connection.",
      },
      {
        term: "Why 4-Way Termination instead of 3-Way?",
        plainEnglish:
          "Because TCP is full-duplex (both sides send independently). When the client sends FIN, the server immediately ACKs it—but waits to send its own FIN until any remaining server responses finish sending.",
      },
      {
        term: "Why must TCP connections terminate?",
        plainEnglish:
          "Open stateful connections consume memory and port slots on both machines; closing unused connections frees server resources for new users.",
      },
    ],
    sections: [
      {
        heading: "1. Why Connections Must Close Gracefully",
        body: "Once the 3-way handshake finishes, client and server exchange HTTP, SMTP, or WebSocket messages over the live TCP connection. Eventually, the client finishes all its requests (logging in, fetching data, submitting forms). Leaving that stateful connection open forever wastes memory and socket descriptors on the server, so TCP uses a graceful 4-Way Termination process (FIN → ACK → FIN → ACK) to tear it down cleanly.",
      },
      {
        heading: "2. Steps 1 & 2 — Client Sends FIN, Server Sends ACK",
        body: "First, the client has nothing left to request, so it sends a TCP segment with the FIN (Finish) flag set: 'My work is done—I want to close my side of the connection.' The server immediately replies with an ACK: 'Noted—I acknowledge you want to close.'",
      },
      {
        heading: "3. Steps 3 & 4 — Why Server Sends a Separate FIN, Then Client ACKs",
        body: "Why didn't the server merge ACK + FIN into one packet the way it merged SYN-ACK when opening? Because when the client says 'I'm done requesting', the server might STILL be busy sending back the final HTTP responses! So the server first ACKs the client's FIN immediately, finishes transmitting any remaining responses, and ONLY when the server's work is also completely done does the server send its own separate FIN packet ('I have nothing left to send either—closing my side'). Finally, the client replies with an ACK ('Noted, closing!'), and the TCP connection is officially closed and freed from memory.",
        exampleTitle: "TCP 4-Way Termination Timeline (FIN · ACK · FIN · ACK)",
        exampleCode: `1. Client ── FIN (My work is done) ──────────────────────▶ Server
2. Client ◀─ ACK (Noted; let me finish pending responses) ── Server
   ... (Server finishes sending any remaining data) ...
3. Client ◀─ FIN (My work is done too; ready to close) ─── Server
4. Client ── ACK (Confirmed, closing connection) ────────▶ Server
   ✓ Connection Closed & Resources Freed`,
        highlight:
          "Interview classic: Why is TCP connection setup a 3-way handshake (SYN, SYN-ACK, ACK) while teardown is 4-way (FIN, ACK, FIN, ACK)? Because the server may still have pending data to send after the client stops sending!",
      },
    ],
    keyTakeaway:
      "TCP closes in 4 steps (FIN → ACK → FIN → ACK) because each side closes its sending stream independently, ensuring no final server responses get cut off.",
    relatedGlossarySlugs: ["tcp-3-way-handshake", "http-https", "port-and-socket", "wireshark"],
    relatedCaseSlugs: ["polymarket-debugbear-script-hijack"],
    quiz: [
      {
        id: "1-12-q1",
        question: "What is the exact 4-step sequence of TCP 4-way connection termination?",
        options: [
          "SYN → SYN-ACK → ACK → FIN",
          "FIN → ACK → FIN → ACK",
          "RST → SYN → ACK → FIN",
          "PING → PONG → FIN → ACK",
        ],
        correctIndex: 1,
        explanation:
          "TCP teardown uses four steps: Client sends FIN, Server sends ACK, Server sends FIN when done sending data, and Client sends ACK.",
      },
      {
        id: "1-12-q2",
        question:
          "Why doesn't the server normally merge its ACK and FIN into one packet right when the client sends FIN?",
        options: [
          "Because TCP headers don't allow ACK and FIN together",
          "Because the server might still have pending responses to finish sending to the client before closing its own side",
          "Because only switches can send FIN flags",
          "Because UDP handles the server's closing step",
        ],
        correctIndex: 1,
        explanation:
          "The client's FIN only means the client has stopped sending. The server ACKs right away, finishes transmitting any remaining data, and sends its own FIN afterward.",
      },
      {
        id: "1-12-q3",
        question: "Why is it important for client and server to terminate finished TCP connections?",
        options: [
          "Open stateful connections consume memory and socket resources on both machines",
          "Closing a connection deletes the user's browser cookies",
          "Unclosed connections change your laptop's MAC address",
          "TCP only allows one HTTP request per day",
        ],
        correctIndex: 0,
        explanation:
          "Because TCP maintains per-connection state in host memory, closing completed connections frees resources for new traffic.",
      },
    ],
  },
  {
    slug: "tcp-sequence-and-ack-numbers",
    number: "1.13",
    title: "TCP Sequence & Acknowledgement Numbers: How Reliability Actually Works",
    subtitle:
      "Learn how TCP numbers every byte in a stream, reorders out-of-order segments, rejects duplicates, and uses ACK numbers to detect and retransmit dropped packets.",
    readTime: "8 min read",
    hook: "We know TCP guarantees every byte arrives intact and in order—even if packets take different routes across the internet or get dropped midway. That entire reliability magic comes down to two numbers in the TCP header: Sequence Number and Acknowledgement Number.",
    analogy: {
      title: "Numbered Book Pages + 'Send Me Page 4 Next' Postcards",
      body: "Imagine mailing a 13-page story in 3 envelopes: Pages 1–3 ('TCP'), Pages 4–8 ('Hello'), and Pages 9–13 ('World'). Even if Envelope 2 arrives before Envelope 1, the page numbers let you put the story back in order—and as soon as you read Pages 1–3, you text the sender 'Next page I expect is Page 4' (ACK = 4). If Envelope 3 (Page 9) shows up while Page 4 is still missing, you keep texting 'Still waiting for Page 4!' until they resend it.",
    },
    jargonDecoder: [
      {
        term: "What is a TCP Sequence Number?",
        plainEnglish:
          "The byte-position of the FIRST byte inside a TCP segment relative to the original continuous data stream (for example, 'Hello' starts at byte 4 in 'TCPHelloWorld').",
      },
      {
        term: "What is an Initial Sequence Number (ISN)?",
        plainEnglish:
          "The starting sequence number shared during the SYN packet of the 3-way handshake. In real life it is a large random number (like 1000 or millions), though tools like Wireshark show a 0-based Relative Sequence Number to keep math simple.",
      },
      {
        term: "What is a TCP Acknowledgement (ACK) Number?",
        plainEnglish:
          "The NEXT byte sequence number the receiver expects to receive next (Received Seq + Payload Bytes). Only active when the TCP ACK flag bit is 1.",
      },
      {
        term: "What is a Relative Sequence Number?",
        plainEnglish:
          "A simplified 0-based counter shown by packet analyzers like Wireshark so engineers can read Seq=1, 4, 9 instead of adding huge 32-bit random ISNs in their heads.",
      },
    ],
    sections: [
      {
        heading: "1. Every Byte Is Numbered: How Sequence Numbers Are Assigned",
        body: "When an app sends a continuous stream of bytes—for simplicity, imagine the string 'TCPHelloWorld' (13 bytes, 1 byte per letter)—TCP splits it into independent Segments: Segment 1 = 'TCP' (3 bytes), Segment 2 = 'Hello' (5 bytes), Segment 3 = 'World' (5 bytes). The Sequence Number stored inside a segment's header is simply the position of its FIRST byte in the original stream! Since 'T' is at position 1, 'TCP' gets Seq = 1 (covering bytes 1, 2, 3). 'Hello' starts at 'H' (position 4), so it gets Seq = 4 (covering bytes 4–8). 'World' starts at 'W' (position 9), so it gets Seq = 9 (covering bytes 9–13). If a 4th segment 'Test' followed, it would start at Seq = 14.",
        exampleTitle: "Byte-Position Sequence Numbering ('TCPHelloWorld')",
        exampleCode: `Original Stream :  T C P | H e l l o | W o r l d | T e s t
Byte Positions  :  1 2 3 | 4 5 6 7 8 | 9 . . . 13| 14 . . 17
Segment 1 ('TCP')   → Seq = 1   (Length = 3 bytes)
Segment 2 ('Hello') → Seq = 4   (Length = 5 bytes)
Segment 3 ('World') → Seq = 9   (Length = 5 bytes)
Segment 4 ('Test')  → Seq = 14  (Length = 4 bytes)`,
      },
      {
        heading: "2. Initial Sequence Number (ISN) & Why SYN Uses Seq 0",
        body: "During the 3-Way Handshake, the opening SYN packet itself is a TCP segment, so it consumes the Initial Sequence Number (for simplicity, ISN = 0; in real life, a large random number like 1000 or 5,000,000+). Because the SYN segment used position 0 (or 1000), your first real application data segment ('TCP') starts at Seq = 1 (or 1001, followed by 1004 and 1009). Your mental model never changes—every segment's sequence number is always relative to the ISN exchanged in SYN, and Wireshark automatically displays relative numbers starting from 0 for convenience.",
      },
      {
        heading: "3. Three Jobs Sequence Numbers Perform at the Receiver",
        body: "Because each segment travels inside its own IP packet, segments can take different router paths and arrive out of order—for example 'Hello' (Seq=4) arrives before 'TCP' (Seq=1) and 'World' (Seq=9). First, Sequence Numbers let the receiver reassemble them back into exact 'TCPHelloWorld' order. Second, if 'Hello' drops midway, the receiver gets Seq=1 (3 bytes → expects 4 next) and then Seq=9, immediately noticing byte 4 is missing. Third, if high latency causes the sender to retransmit 'Hello' (Seq=4) even after the original copy eventually arrives, the receiver checks memory, sees Seq=4 is already stored, and discards the duplicate!",
      },
      {
        heading: "4. How Acknowledgement (ACK) Numbers Confirm Data & Spot Drops",
        body: "Whenever the TCP header's ACK flag is 1, the Acknowledgement Number field tells the sender: 'Here is the NEXT sequence number I expect to receive.' When 'TCP' (Seq=1, 3 bytes) arrives, the receiver computes 1 + 3 = 4 and sends ACK = 4. When 'Hello' (Seq=4, 5 bytes) arrives, it sends ACK = 9 (4 + 5). When 'World' (Seq=9, 5 bytes) arrives, it sends ACK = 14. Now watch what happens when 'Hello' (Seq=4) drops in transit and 'World' (Seq=9) arrives instead: because byte 4 is still missing, the receiver keeps sending ACK = 4 (NOT 14!). Seeing ACK = 4 repeat even after sending 'World', the sender immediately realizes 'Hello' was lost and retransmits Seq=4—and as soon as 'Hello' arrives, the receiver sends ACK = 14!",
        exampleTitle: "Detecting a Dropped Segment Using ACK Numbers",
        exampleCode: `1. Sender sends 'TCP' (Seq=1, 3B)    → Receiver gets bytes 1–3 → replies ACK = 4
2. Sender sends 'Hello' (Seq=4, 5B)  → DROPPED on the network!
3. Sender sends 'World' (Seq=9, 5B)  → Receiver gets bytes 9–13, still missing 4 → replies ACK = 4!
4. Sender sees ACK = 4 repeating     → Retransmits 'Hello' (Seq=4) → Receiver jumps to ACK = 14 ✓`,
      },
    ],
    keyTakeaway:
      "Sequence Number marks the first byte of the segment you are sending; Acknowledgement Number tells the sender the very next byte you expect—together enabling ordering, deduplication, and retransmission.",
    relatedGlossarySlugs: ["tcp-3-way-handshake", "wireshark", "http-https", "port-and-socket"],
    relatedCaseSlugs: ["brontoo-cedge-jenkins-ransomware"],
    quiz: [
      {
        id: "1-13-q1",
        question:
          "If Segment 1 starts at Seq = 1 and carries 3 bytes ('TCP'), what Sequence Number will Segment 2 ('Hello', 5 bytes) have?",
        options: ["Seq = 2", "Seq = 3", "Seq = 4", "Seq = 9"],
        correctIndex: 2,
        explanation:
          "Segment 1 covers bytes 1, 2, and 3, so the first byte of Segment 2 ('H') sits at position 4 (1 + 3 = 4).",
      },
      {
        id: "1-13-q2",
        question:
          "A receiver gets Segment 1 (Seq = 1, 3 bytes) and then Segment 3 (Seq = 9, 5 bytes), while Segment 2 (Seq = 4) was dropped. What ACK number does the receiver send?",
        options: [
          "ACK = 14",
          "ACK = 4 (still expecting byte 4 next)",
          "ACK = 9",
          "ACK = 0",
        ],
        correctIndex: 1,
        explanation:
          "ACK always reports the next missing/expected byte. Since byte 4 hasn't arrived yet, the receiver keeps sending ACK = 4 so the sender knows to retransmit Segment 2.",
      },
      {
        id: "1-13-q3",
        question: "How does a TCP receiver stop duplicate retransmitted segments from corrupting your file?",
        options: [
          "It checks the Sequence Number against bytes already stored in memory and discards duplicates",
          "It asks DNS to delete the extra packet",
          "It lowers the TTL to 0",
          "It turns off the ACK flag permanently",
        ],
        correctIndex: 0,
        explanation:
          "If a delayed packet and its retransmission both arrive, the receiver sees the duplicate Sequence Number already exists in its buffer and discards it.",
      },
    ],
  },
  {
    slug: "tcp-segment-anatomy",
    number: "1.14",
    title: "Anatomy of a TCP Segment: All Header Fields, Flags & Options",
    subtitle:
      "Inspect every field inside the 20-to-60 byte TCP Segment header—from Ports, 32-bit Seq/ACK numbers, and Data Offset to all Control Flags (SYN, ACK, FIN, RST, PSH, ECE, CWR) and Options.",
    readTime: "9 min read",
    hook: "UDP's entire header fits in 8 bytes. Why does a TCP Segment need at least 20 bytes—and up to 60 bytes with Options? Let's zoom into the official TCP RFC header field by field.",
    analogy: {
      title: "An Armored Cargo Container Manifest",
      body: "If a UDP Datagram is a 4-line shipping label, a TCP Segment is a full armored-truck manifest: it tracks room numbers (Ports), exact crate numbers (Seq/ACK), where the paperwork ends and cargo starts (Data Offset), truck capacity (Window Size), emergency stop/express-delivery switches (RST and PSH flags), traffic slowdown warnings (ECE and CWR), tamper seal (Checksum), and extra expandable pockets (Options).",
    },
    jargonDecoder: [
      {
        term: "What is Data Offset?",
        plainEnglish:
          "A 4-bit number (measured in 4-byte rows) telling the receiver where the TCP header ends and the real Application Data begins. Minimum is 5 (5 × 4 = 20 bytes); if > 5, TCP Options are present.",
      },
      {
        term: "What is Window Size?",
        plainEnglish:
          "A 16-bit (2-byte) capacity advertisement telling the sender how much data the receiver can currently buffer without getting overwhelmed (Flow Control).",
      },
      {
        term: "RST vs. FIN Flag",
        plainEnglish:
          "FIN closes a connection politely when both sides finish. RST (Reset) is an emergency abort—sent when a server crashes or a port is closed—tearing down the connection immediately.",
      },
      {
        term: "ECE & CWR Congestion Flags",
        plainEnglish:
          "When an internet router gets congested, the server sets ECE=1 ('Network congestion—slow down!'). The client slows its sending rate and replies with CWR=1 ('Congestion Window Reduced').",
      },
    ],
    sections: [
      {
        heading: "1. Required 20-Byte TCP Header Layout (5 Rows × 4 Bytes)",
        body: "Just like UDP, TCP's official RFC draws its header as 32-bit (4-byte) wide rows for readability, though on the physical wire it flows as one continuous byte stream inside an IP packet. Every TCP segment carries 20 bytes of mandatory header fields (5 rows × 4 bytes): Source Port (2B) + Destination Port (2B) = 4B; Sequence Number (4B, supporting 2^32 ≈ 4 billion values); Acknowledgement Number (4B, ≈ 4 billion values); Data Offset (4 bits) + Reserved for future use (4 bits, always 0) + Control Flags (8 bits) = 2B; Window Size (2B); Checksum (2B); and Urgent Pointer (2B). Total mandatory header = 2 + 2 + 4 + 4 + 2 + 2 + 2 + 2 = 20 bytes!",
        exampleTitle: "Official TCP Segment Header (20 Bytes Required + Up to 40 Bytes Options)",
        exampleCode: ` 0        4        8              15 16                   31
+--------+--------+-----------------+----------------------+
|       Source Port (2 Bytes)       | Destination Port (2B)| Row 1 (4B)
+-----------------------------------+----------------------+
|               Sequence Number (4 Bytes / 32 bits)        | Row 2 (4B)
+----------------------------------------------------------+
|           Acknowledgement Number (4 Bytes / 32 bits)     | Row 3 (4B)
+--------+--------+-----------------+----------------------+
|Offset  |Res(0)  |  Control Flags  |  Window Size (2 B)   | Row 4 (4B)
+--------+--------+-----------------+----------------------+
|       Checksum (2 Bytes)          | Urgent Pointer (2 B) | Row 5 (4B)
+-----------------------------------+----------------------+
|       Options (0 to 40 Bytes — up to 10 extra rows)      | Optional
+----------------------------------------------------------+
|       Application Payload Data (HTTP, SSH, FTP, SMTP)    | Payload`,
      },
      {
        heading: "2. Data Offset, Reserved Bits, Window Size, Checksum & Urgent Pointer",
        body: "How does your OS strip off the TCP header to extract raw HTTP or SQL data? It reads Data Offset! Each unit of Data Offset equals 4 bytes (one row). Because 5 mandatory rows equal 20 bytes, Data Offset is at minimum 5. If Data Offset is 7, the header is 7 × 4 = 28 bytes (meaning 8 bytes of Options are included) and Data starts right after byte 28. Reserved (4 bits) stays 0 for future protocol updates. Window Size (2B) tells the sender the receiver's buffer capacity so a fast sender doesn't flood a slower machine with 1 GB all at once. Checksum (2B) hashes header + payload so corrupted segments are dropped. Urgent Pointer (2B, active when URG=1) was designed to flag urgent bytes like Ctrl+C in legacy Telnet, though modern OSes rarely use it due to Windows/Linux differences.",
      },
      {
        heading: "3. All TCP Control Flags Explained (1 = Enabled, 0 = Off)",
        body: "Inside Row 4 sit the single-bit Control Flags that tell endpoints what action a segment represents: SYN (1 during connection setup to sync Initial Sequence Number), ACK (1 whenever Acknowledgement Number is valid), FIN (1 for polite graceful shutdown), RST (1 for immediate emergency abort when a port closes or process crashes), PSH (Push—tells the OS 'Do not wait and buffer segments in memory; deliver this immediately up to Express/the app!'), ECE (ECN-Echo—server warns client that an intermediate router signaled network congestion), and CWR (Congestion Window Reduced—client confirms it noticed ECE=1 and slowed down its data flow).",
        exampleTitle: "Quick TCP Flags Cheat Sheet",
        exampleCode: `SYN → Start connection & sync ISN       RST → Abrupt abort (crash / closed port)
ACK → Acknowledgement Number is active    PSH → Skip OS buffering; push to app now
FIN → Polite graceful close             ECE / CWR → Network congestion warning & slowdown`,
      },
      {
        heading: "4. Dynamic Options (0–40 Bytes) & 60-Byte Maximum Header",
        body: "Below the 20 mandatory bytes sits an elastic Options section that can grow up to 40 additional bytes (up to 10 extra 4-byte rows), meaning a TCP header can range anywhere from 20 bytes minimum up to 60 bytes maximum! Important options include MSS (Maximum Segment Size, typically ~1460 bytes of payload per segment), Timestamps (used to measure Round-Trip Time), Window Scale (expands Window Size beyond its 16-bit limit), and Selective ACK (SACK) support. Everything after Data Offset × 4 bytes is the Application Payload—carrying HTTP, HTTPS, SSH, FTP, or SMTP data.",
      },
    ],
    keyTakeaway:
      "A TCP Segment header is 20 bytes minimum (Ports, 32-bit Seq/ACK, Data Offset, Flags, Window, Checksum, Urgent) and up to 60 bytes with Options—carrying every knob TCP uses for reliability, flow, and congestion control.",
    relatedGlossarySlugs: ["tcp-3-way-handshake", "wireshark", "port-and-socket", "packet-sniffing"],
    relatedCaseSlugs: ["oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "1-14-q1",
        question:
          "What is the minimum size of a TCP Segment header (no Options) vs. the maximum size with Options?",
        options: [
          "Minimum 8 bytes; maximum 20 bytes",
          "Minimum 20 bytes (5 rows × 4B); maximum 60 bytes (20B + up to 40B Options)",
          "Minimum 32 bytes; maximum 128 bytes",
          "Always fixed at 40 bytes",
        ],
        correctIndex: 1,
        explanation:
          "The mandatory TCP header takes 20 bytes (5 rows of 4 bytes), and optional headers can add up to 40 bytes—bringing the maximum TCP header size to 60 bytes.",
      },
      {
        id: "1-14-q2",
        question: "What does a Data Offset value of 7 tell the receiving operating system?",
        options: [
          "Wait 7 seconds before replying",
          "The TCP header is 7 × 4 = 28 bytes long (including 8 bytes of Options), and Application Data starts right after byte 28",
          "There are 7 dropped segments to retransmit",
          "The destination port is 7",
        ],
        correctIndex: 1,
        explanation:
          "Each Data Offset unit equals 4 bytes (one 32-bit row). Since 5 = 20 mandatory bytes, 7 = 28 bytes (20B base + 8B Options).",
      },
      {
        id: "1-14-q3",
        question: "What is the difference between the TCP FIN flag and RST flag?",
        options: [
          "FIN initiates a polite graceful shutdown; RST aborts the connection immediately when something crashes or a port is closed",
          "FIN encrypts the payload; RST calculates the checksum",
          "FIN starts a connection; RST sets the Window Size",
          "They do the exact same thing",
        ],
        correctIndex: 0,
        explanation:
          "FIN triggers the graceful 4-way closure so both sides finish pending data; RST abruptly tears down the connection and flushes state on error/crash.",
      },
    ],
  },
  {
    slug: "mtu-mss-and-pmtud",
    number: "1.15",
    title: "MTU, MSS, IP Fragmentation & Path MTU Discovery (PMTUD)",
    subtitle:
      "Calculate exactly how much payload fits inside a single packet (1500B MTU → 1460B MSS), why IP fragmentation wastes bandwidth, and how routers discover the smallest MTU along a path.",
    readTime: "8 min read",
    hook: "When you upload a 3,000-byte JSON payload over Wi-Fi, how does TCP decide to slice it into 1,460-byte chunks instead of 1,500 or 2,000? And what happens when one small router in the middle of the internet can only handle 512 bytes?",
    analogy: {
      title: "Bridge Height Limits on a Cross-Country Highway",
      body: "MTU is the maximum tunnel height on a highway (usually 1500 bytes). If your truck is 1600 bytes tall, you have to unload and split it into two smaller trucks—copying the shipping paperwork onto both (wasting space!). Even better: before loading cargo, you check the truck's roof thickness (IP + TCP headers = 40 bytes) so you only pack 1460 bytes of cargo (MSS). And if a tiny 512-byte bridge sits miles ahead, Path MTU Discovery sends test trucks marked 'Do Not Split' so that bridge warns you to pack 512-byte trucks from the start.",
    },
    jargonDecoder: [
      {
        term: "What is MTU (Maximum Transmission Unit)?",
        plainEnglish:
          "The largest IP packet (in bytes) a network link like Wi-Fi or Ethernet can carry without splitting it apart. Standard home Wi-Fi/Ethernet MTU is 1500 bytes (data centers use 9000-byte Jumbo Frames).",
      },
      {
        term: "Is the Ethernet Header inside MTU?",
        plainEnglish:
          "No! MTU counts ONLY the IP Packet (IP Header + TCP/UDP Header + Application Payload). The 14-byte Layer 2 Ethernet Frame header sits outside MTU.",
      },
      {
        term: "What is MSS (Maximum Segment Size)?",
        plainEnglish:
          "A TCP-only limit measuring the maximum Application Payload bytes inside one TCP segment: MTU − IP Header (20B) − TCP Header (20B) = 1500 − 40 = 1460 bytes.",
      },
      {
        term: "What is PMTU & PMTUD?",
        plainEnglish:
          "Path MTU (PMTU) is the smallest MTU among every router between client and server. Path MTU Discovery (PMTUD) finds it using the IP 'Don't Fragment' (DF=1) flag and ICMP error replies.",
      },
    ],
    sections: [
      {
        heading: "1. MTU & Why IP Fragmentation Hurts Performance",
        body: "Most Wi-Fi and Ethernet networks have a standard MTU of 1500 bytes (though cloud data centers like AWS/Azure often enable 9000-byte Jumbo Frames internally). That means one IP packet—IP Header (20B) + TCP/UDP Header + Payload—cannot exceed 1500 bytes without IP Fragmentation. Suppose you try sending a 1600-byte IP packet (20B IP Header + 1580B Payload) over a 1500-byte link. Your OS must split it into two standalone IP fragments: Fragment 1 takes 1500 bytes (20B IP Header + 1480B Payload), and Fragment 2 takes the leftover 100B Payload PLUS a duplicated 20B IP Header = 120 bytes! Sending 1600 bytes turned into 1500 + 120 = 1620 bytes across two Ethernet frames—wasting bandwidth and adding security/reassembly risk.",
        exampleTitle: "1600-Byte IP Packet Fragmenting on a 1500-Byte Link",
        exampleCode: `Original IP Packet (1600 B) = 20B IP Header + 1580B Payload  (Exceeds 1500B MTU!)
  ├─ Fragment 1 (1500 B) = 20B IP Header + 1480B Payload  → Ethernet Frame 1
  └─ Fragment 2 ( 120 B) = 20B IP Header +  100B Payload  → Ethernet Frame 2
Total sent = 1620 Bytes (20 extra duplicated IP header bytes wasted!)`,
      },
      {
        heading: "2. MSS: How TCP Prevents Fragmentation Before Sending",
        body: "Unlike MTU (which applies at Layer 3 to the whole IP packet), MSS (Maximum Segment Size) is a TCP-only value measuring purely the Application Payload inside one segment. Using standard 1500B MTU: MSS = 1500 − 20 (IP header) − 20 (TCP header) = 1460 bytes. During the TCP 3-Way Handshake (SYN), client and server advertise their MSS inside the TCP Options field! When your client later sends 3,000 bytes of HTTP data and knows the server's MSS is 1460, TCP cleanly slices it into three segments: 1460B + 1460B + 80B. Once each 1460B segment adds its 20B TCP header and 20B IP header, the resulting IP packet is an exact 1500 bytes—zero fragmentation!",
        exampleTitle: "MSS Formula & Chunking 3,000 Bytes",
        exampleCode: `MSS = MTU (1500) - IP Header (20) - TCP Header (20) = 1460 Bytes
3,000B App Data → Seg 1 (1460B) + Seg 2 (1460B) + Seg 3 (80B)
Seg 1 (1460B) + 20B TCP + 20B IP = 1500B IP Packet (Matches MTU cleanly!)`,
      },
      {
        heading: "3. The Hidden Bottleneck: Path MTU Discovery (PMTUD)",
        body: "What if both your laptop and the destination server have 1500B MTUs, yet two routers in the middle of the internet have smaller MTUs—say Router 1 = 1420 bytes and Router 2 = 512 bytes? Without Path MTU Discovery, your 1500B packet gets fragmented at Router 1 and then fragmented AGAIN at Router 2 into 3 pieces! To prevent this, PMTUD finds the smallest MTU along the path (PMTU = 512 bytes) automatically: (1) Your OS sets the DF (Don't Fragment) bit = 1 in the IP header and sends a 1500B packet. (2) Router 1 (MTU 1420) sees 1500 > 1420 and DF=1, so it drops the packet and replies via ICMP: 'Fragmentation Needed, my MTU is 1420.' (3) Your OS shrinks packets to 1420B (DF=1) and retries—passing Router 1! (4) Router 2 (MTU 512) drops it and sends ICMP: 'Fragmentation Needed, my MTU is 512.' (5) Your OS locks packet size to 512B, and every packet now crosses the entire route with zero fragmentation!",
        exampleTitle: "Path MTU Discovery Step-by-Step (DF = 1 + ICMP)",
        exampleCode: `1. Client sends 1500B (DF=1) → Router 1 (MTU 1420) drops → ICMP "Need Frag · MTU=1420"
2. Client sends 1420B (DF=1) → Passes Router 1 → Router 2 (MTU 512) drops → ICMP "MTU=512"
3. Client sends  512B (DF=1) → Passes Router 1 & Router 2 → Reaches Server cleanly! ✓`,
        highlight:
          "Security & real-world note: Just like traceroute's * * *, blindly blocking ALL ICMP traffic on firewalls can break PMTUD ('PMTUD Black Hole'), causing large HTTPS packets to silently vanish!",
      },
    ],
    keyTakeaway:
      "Standard Ethernet/Wi-Fi MTU is 1500 bytes (giving TCP an MSS of 1460 bytes), and Path MTU Discovery uses the IP Don't Fragment flag + ICMP feedback to avoid mid-path fragmentation.",
    relatedGlossarySlugs: ["mtu", "ip-address", "icmp", "tcp-3-way-handshake"],
    relatedCaseSlugs: ["french-supermarkets-ot-defrost"],
    quiz: [
      {
        id: "1-15-q1",
        question:
          "Given a standard 1500-byte MTU, a 20-byte IP header, and a 20-byte TCP header, what is the standard TCP MSS?",
        options: ["1500 bytes", "1480 bytes", "1460 bytes", "1400 bytes"],
        correctIndex: 2,
        explanation:
          "MSS = MTU (1500) − IP Header (20) − TCP Header (20) = 1460 bytes of application payload per TCP segment.",
      },
      {
        id: "1-15-q2",
        question: "Why is IP fragmentation avoided whenever possible?",
        options: [
          "Because each fragment must duplicate the 20-byte IP header (increasing total bytes transmitted) and adds reassembly overhead",
          "Because Ethernet frames cannot carry IP packets smaller than 1500 bytes",
          "Because DNS blocks fragmented packets",
          "Because MAC addresses double in length during fragmentation",
        ],
        correctIndex: 0,
        explanation:
          "Splitting a 1600B packet on a 1500B link duplicates the 20B IP header (1500B + 120B = 1620B), wasting bandwidth and risking dropped fragments.",
      },
      {
        id: "1-15-q3",
        question:
          "How does Path MTU Discovery (PMTUD) discover a 512-byte bottleneck router in the middle of the internet?",
        options: [
          "It sends packets with DF (Don't Fragment) = 1 so oversized packets are dropped and routers return ICMP 'Fragmentation Needed' with their MTU",
          "It runs Netcat on port 512 on every router",
          "It lowers TCP Window Size to 0",
          "It switches from IPv4 to MAC-only routing",
        ],
        correctIndex: 0,
        explanation:
          "With DF=1, routers cannot fragment oversized packets; instead they drop them and notify the sender via ICMP with their link's smaller MTU.",
      },
    ],
  },
];

export const MODULE_2_META = {
  id: "module-2",
  badge: "MODULE 2 · TRANSPORT, DNS, HTTP & QUIC",
  title: "Transport Reliability, DNS, HTTP & QUIC Protocols",
  subtitle:
    "Master how TCP prevents fast senders from crashing slow receivers or routers, inspect real packets in Wireshark, trace DNS lookups and spoofing defenses, see how HTTP evolved from HTTP/0.9/1.1 to HTTP/2 binary frames & HPACK, and explore QUIC (RFC 9000) powering HTTP/3.",
  outcome:
    "By the end of Module 2, you will be able to explain TCP Flow Control (rwnd, Sliding Window, Window Scaling) vs. Congestion Control (cwnd, Slow Start, Congestion Avoidance), filter real TCP/DNS/HTTP packets in Wireshark, walk through recursive DNS resolution and PTR/SPF/DKIM/DMARC records, read raw HTTP headers & ETag 304 caching, diagnose HTTP/1.1 HoL blocking & Slowloris DoS, explain HTTP/2 9-byte binary frames & HPACK compression, and understand QUIC's built-in TLS, user-space design, 1-RTT/0-RTT handshakes, and Connection Migration.",
};

export const MODULE_2_LESSONS: CurriculumLesson[] = [
  {
    slug: "tcp-flow-and-congestion-control",
    number: "2.1",
    title: "TCP Flow Control & Congestion Control",
    subtitle:
      "Why TCP ditched Stop-and-Wait for Sliding Windows, Window Scaling, rwnd, and cwnd (Slow Start & Congestion Avoidance).",
    readTime: "9 min read",
    hook: "Sending 1 KB at a time and waiting for an ACK would take 7 to 9 hours just to upload a 2 GB file. How does TCP blast megabytes onto the wire at high speed without overflowing your phone's RAM (Flow Control) or choking internet routers in the middle (Congestion Control)?",
    analogy: {
      title: "Warehouse Dock Space vs. Highway Traffic",
      body: "Imagine shipping boxes from a factory to a store. Flow Control (rwnd) is the store manager calling you: 'My backroom only has space for 20 boxes right now—stop if it hits 0!' Congestion Control (cwnd) is watching the highway between you: even if the store has a huge empty warehouse, you start with 1 truck, double to 2, 4, 8, and immediately slow down the moment you spot a traffic jam (dropped packets on routers).",
    },
    jargonDecoder: [
      {
        term: "What is Flow Control (rwnd)?",
        plainEnglish:
          "Receiver Window (rwnd) is a field in every TCP header where the receiver tells the sender exact free bytes left in its receive buffer so a fast server never overwhelms a slower client.",
      },
      {
        term: "What is TCP Window Scaling?",
        plainEnglish:
          "Because the original 16-bit TCP Window field caps out at 65,535 bytes (65 KB), TCP negotiates a scale factor (0 to 14) during the handshake so Window Size × 2^scale expands up to 1 GB.",
      },
      {
        term: "What is Congestion Control (cwnd)?",
        plainEnglish:
          "Congestion Window (cwnd) is the sender's own safety limit protecting middle routers on the internet—starting small (Slow Start) and shrinking immediately when packet loss signals router congestion.",
      },
    ],
    sections: [
      {
        heading: "1. Why Stop-and-Wait Fails & How Cumulative ACK Helps",
        body: "In basic Stop-and-Wait, a sender transmits Segment 1 (Seq 1), pauses completely, waits for ACK 2, and only then sends Segment 2. While simple for tiny embedded sensors, transferring a 2 GB file in 1 KB chunks forces ~2 million round-trip waits—taking roughly 7 to 9 hours even on decent links. TCP solves this with pipelining and Cumulative Acknowledgements: instead of acknowledging every single chunk one by one, the sender sends Segments 1, 2, and 3 back-to-back, and the receiver replies with a single ACK 4 ('I received everything up to byte 3; send byte 4 next').",
        exampleTitle: "Stop-and-Wait vs. Pipelined Cumulative ACK",
        exampleCode:
          "Stop-and-Wait:  Send Seg 1 → wait RTT → ACK 2 → Send Seg 2 → wait RTT → ACK 3\nCumulative ACK: Send Seg 1, Seg 2, Seg 3 together → Server replies ACK 4\nResult: Sender does not stall after every tiny packet.",
        highlight:
          "ACK 4 means bytes 1 through 3 arrived safely—saving round-trip delays and header overhead.",
      },
      {
        heading: "2. Flow Control: Receive Buffer, Window Size = 0 & Sliding Window",
        body: "Every receiver reserves a RAM queue called the Receive Buffer. Before the application reads data out of it, incoming TCP bytes sit in that buffer. In every ACK, the receiver advertises its remaining free space inside the Window Size header (rwnd). As long as space remains, the sender keeps a Sliding Window of unacknowledged bytes moving forward. If the receiving app freezes and the buffer fills completely, the receiver sends Window Size = 0, forcing the sender to pause until a Window Update packet announces free space again.",
        exampleTitle: "Dynamic Sliding Window Lifecycle",
        exampleCode:
          "1. Server Buffer Free: 40 KB → Sends ACK with rwnd = 40 KB\n2. App slows down, buffer fills → Sends ACK with rwnd = 0 (Sender pauses)\n3. App reads 16 KB from buffer → Server sends Window Update (rwnd = 16 KB)\n4. Sender immediately resumes blasting up to 16 KB of unacknowledged bytes.",
        highlight:
          "Notice the dynamic growth and shrinking: TCP's window is never static—it adapts on every single ACK.",
      },
      {
        heading: "3. Window Scaling: Breaking the 65 KB Ceiling",
        body: "The TCP header allocates only 16 bits for Window Size, meaning the largest number it can write directly is 2^16 − 1 = 65,535 bytes (~65 KB). On modern 1 Gbps fiber links, waiting for an ACK every 65 KB starves the connection. During the 3-way handshake, both sides exchange a TCP Option called Window Scale (0 to 14). From then on, the real buffer size equals Window Size × 2^scale. With a scale factor of 8 (2^8 = 256), a 65,000 header value represents roughly 16 MB in flight—shrinking a 2 GB transfer from 7–9 hours down to roughly 2 minutes.",
        exampleTitle: "16-Bit Limit vs. Window Scaling Math",
        exampleCode:
          "Without Scaling: Max in-flight data = 65,535 bytes (~65 KB)\nWith Scale = 8:  Window (65,000) × 2^8 (256) = 16,640,000 bytes (~16 MB)\nImpact on 2 GB file: 7–9 hours (Stop-and-Wait) → ~2 minutes (Scaled Window)",
      },
      {
        heading: "4. Congestion Control: Slow Start, ssthresh & Congestion Avoidance",
        body: "Even if the receiver advertises rwnd = 16 MB, blasting 16 MB at once could overflow small intermediate ISP routers and trigger massive packet drops. So the sender maintains its own Congestion Window (cwnd) and always obeys: Effective Window = min(rwnd, cwnd). In Slow Start, cwnd starts small (e.g., 1 or 10 MSS) and doubles every round trip (1 → 2 → 4 → 8 → 16...) until reaching the Slow Start Threshold (ssthresh, say 128). Above ssthresh, TCP enters Congestion Avoidance, growing linearly (cwnd += 1/cwnd per ACK). If a timeout or 3 duplicate ACKs signal router loss, TCP slashes cwnd sharply and restarts carefully.",
        exampleTitle: "Slow Start → Congestion Avoidance → Loss Backoff",
        exampleCode:
          "Sender Rule: Effective Window = min(rwnd, cwnd)\n\nPhase 1 (Slow Start, cwnd < ssthresh=128): 1 → 2 → 4 → 8 → 16 → 32 → 64 → 128\nPhase 2 (Congestion Avoidance): 128 → 129 → 130 ... (linear growth)\nPacket Drop Detected (Router Buffer Full): Shrink cwnd & reset ssthresh = cwnd / 2",
        highlight:
          "Security tie-in: Attackers exploit Slow Start and Window Size = 0 in Slowloris and TCP exhaustion attacks to tie up server sockets indefinitely.",
      },
    ],
    keyTakeaway:
      "Flow Control (rwnd + Sliding Window + Window Scaling) protects the receiver's RAM, while Congestion Control (cwnd + Slow Start + Congestion Avoidance) protects intermediate routers—and TCP always caps in-flight bytes at min(rwnd, cwnd).",
    relatedGlossarySlugs: ["tcp-3-way-handshake", "ddos", "port-and-socket"],
    relatedCaseSlugs: ["litellm-pypi-supply-chain"],
    quiz: [
      {
        id: "2-1-q1",
        question:
          "If a receiver's rwnd is 16 MB (thanks to Window Scaling), why might a TCP sender still only send 64 KB at a time?",
        options: [
          "Because the sender's Congestion Window (cwnd) is smaller, and TCP enforces Effective Window = min(rwnd, cwnd)",
          "Because Cumulative ACK cannot exceed 64 KB",
          "Because Window Scaling only works on UDP",
          "Because routers rewrite MAC addresses above 64 KB",
        ],
        correctIndex: 0,
        explanation:
          "Flow control (rwnd) only measures receiver buffer space; the sender also obeys cwnd so intermediate routers are not flooded.",
      },
      {
        id: "2-1-q2",
        question:
          "What does a receiver send when its Receive Buffer becomes completely full and the app hasn't read data yet?",
        options: [
          "An ACK advertising Window Size = 0, telling the sender to pause until a Window Update arrives",
          "An ICMP Echo Reply",
          "A SYN packet to open a second port",
          "An immediate FIN packet to delete the connection",
        ],
        correctIndex: 0,
        explanation:
          "Zero-window advertisements pause transmission safely without tearing down the TCP session until buffer space opens up.",
      },
      {
        id: "2-1-q3",
        question:
          "How does TCP Window Scaling solve the 16-bit (65,535-byte) header limit?",
        options: [
          "By multiplying the advertised Window Size by 2^scale (where scale factor 0–14 is negotiated during the handshake)",
          "By compressing every HTTP body with ZIP",
          "By switching from IPv4 to 48-bit MAC addresses",
          "By turning off checksums",
        ],
        correctIndex: 0,
        explanation:
          "Window Scaling shifts the 16-bit window value left by the negotiated scale bits (Window Size × 2^scale), unlocking multi-megabyte windows.",
      },
    ],
  },
  {
    slug: "inspect-tcp-with-wireshark",
    number: "2.2",
    title: "Inspecting TCP & DNS Traffic with Wireshark",
    subtitle:
      "Capture live packets, filter noisy traffic with tcp.port and dns, verify Seq/Ack numbers, and spot dangerous plaintext leaks.",
    readTime: "7 min read",
    hook: "Understanding TCP theory is one thing—watching real SYN, DNS, and HTTP packets scroll across your network card in real time turns invisible bugs and password leaks into plain sight.",
    labId: "wireshark-capture",
    labTitle: "Interactive Lab: Simulated Wireshark Packet Capture",
    labSubtitle:
      "Click filter pills (All, TCP Handshake, DNS Query, HTTP Cleartext) and select any captured packet to inspect its Ethernet, IP, TCP/UDP, and plaintext payload layers.",
    analogy: {
      title: "Airport Baggage X-Ray Scanner",
      body: "Normally, sealed boxes roll down a conveyor belt and nobody sees inside. Wireshark is the security X-ray screen sitting on your network card—every Ethernet frame entering or leaving your laptop is paused, opened layer by layer, and labeled cleanly.",
    },
    jargonDecoder: [
      {
        term: "What is Wireshark?",
        plainEnglish:
          "The world's most popular open-source packet analyzer. It listens to your network interface (Wi-Fi or Ethernet) and decodes raw bytes into readable protocol layers.",
      },
      {
        term: "What is a Display Filter (e.g. tcp.port == 443)?",
        plainEnglish:
          "A search bar rule inside Wireshark that hides thousands of background packets so you only see traffic matching a port, IP, or protocol like dns or http.",
      },
      {
        term: "Why does Relative Sequence Number exist?",
        plainEnglish:
          "Real TCP ISNs are huge random numbers like 2894012214. Wireshark displays them starting from 0 and 1 by default ('Relative Sequence Numbers') so humans can count bytes easily.",
      },
    ],
    sections: [
      {
        heading: "1. Taming the Flood: Essential Display Filters",
        body: "As soon as you click Start Capture on Wi-Fi, hundreds of Slack pings, OS updates, and background telemetry frames flood your screen. Never hunt manually—type Display Filters into the top bar. Notice the difference between '=' and '==' in Wireshark syntax: filter rules use double equals (==), boolean AND (&&), and OR (||).",
        exampleTitle: "Top 5 Wireshark Filters Every Engineer Uses",
        exampleCode:
          "dns                          → Show only DNS domain lookups & replies\ntcp.port == 80 || http       → Isolate unencrypted web traffic\nip.addr == 104.21.45.12      → Follow all packets to/from one server IP\ntcp.flags.syn == 1           → Spot every new TCP 3-way handshake\ntcp.analysis.retransmission  → Hunt dropped packets & network slowness",
        highlight:
          "Tip: Right-click any TCP packet → Follow → TCP Stream to stitch an entire HTTP conversation into one readable text window.",
      },
      {
        heading: "2. Verifying the 3-Way Handshake & Seq/Ack Math",
        body: "Inside Wireshark's middle pane (Packet Details), expand Transmission Control Protocol. On Frame 1 [SYN], you see Seq=0 (relative), Len=0, plus negotiated Options like MSS=1460 and Window Scale. Frame 2 [SYN, ACK] returns Seq=0, Ack=1. Frame 3 [ACK] sends Seq=1, Ack=1. If an HTTP GET of 145 bytes goes out next, the server's ACK jumps straight to Ack=146 (1 + 145)—proving every byte arrived.",
        exampleTitle: "Watching Byte Counters Move in Wireshark",
        exampleCode:
          "Frame 1: Client → Server [SYN]      Seq=0         Len=0\nFrame 2: Server → Client [SYN, ACK] Seq=0  Ack=1  Len=0\nFrame 3: Client → Server [ACK]      Seq=1  Ack=1  Len=0\nFrame 4: Client → Server GET /api   Seq=1  Ack=1  Len=145\nFrame 5: Server → Client [ACK]      Seq=1  Ack=146 Len=0",
      },
      {
        heading: "3. Catching Plaintext Credential Leaks vs. TLS",
        body: "When an app mistakenly calls http:// instead of https://, Wireshark reveals the entire danger in seconds. Clicking an HTTP packet and expanding Hypertext Transfer Protocol prints Authorization headers, session cookies, and JSON passwords in plain English. Switch to HTTPS (port 443), and Wireshark shows TLS Client Hello followed by unreadable Encrypted Application Data.",
        exampleTitle: "Why Red Teamers Love Wireshark on Public Wi-Fi",
        exampleCode:
          "Port 80 (HTTP):  Authorization: Bearer eyJhbGciOiJIUzI1Ni...  [VISIBLE TO SNIFFERS]\nPort 443 (HTTPS): TLSv1.3 Application Data: 9f 82 a1 0e c4... [ENCRYPTED]",
        highlight:
          "Always verify in Wireshark that staging APIs and mobile apps never fall back to plaintext HTTP or unencrypted DNS for sensitive logins.",
      },
    ],
    keyTakeaway:
      "Wireshark turns abstract headers into inspectable reality: master filters like dns, tcp.port, and tcp.analysis.retransmission, track Seq/Ack math, and verify sensitive payloads are TLS-encrypted.",
    relatedGlossarySlugs: ["wireshark", "packet-sniffing", "tcp-3-way-handshake", "http-https"],
    relatedCaseSlugs: ["polymarket-debugbear-script-hijack", "oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "2-2-q1",
        question:
          "Which Wireshark display filter isolates all traffic on port 443 OR DNS lookups?",
        options: [
          "tcp.port == 443 || dns",
          "port = 443 AND dns",
          "grep 443 dns",
          "http.filter == 443",
        ],
        correctIndex: 0,
        explanation:
          "Wireshark display filters use double equals (==) for comparison and || for logical OR.",
      },
      {
        id: "2-2-q2",
        question:
          "If a client at Seq=1, Ack=1 sends a 200-byte HTTP GET request, what Ack number will the server return?",
        options: [
          "Ack=201",
          "Ack=200",
          "Ack=2",
          "Ack=0",
        ],
        correctIndex: 0,
        explanation:
          "The server acknowledges receiving bytes 1 through 200 and expects byte 201 next.",
      },
      {
        id: "2-2-q3",
        question:
          "What does Follow → TCP Stream show on an HTTP (port 80) connection compared to HTTPS (port 443)?",
        options: [
          "Plaintext readable headers/body on HTTP, versus scrambled TLS ciphertext bytes on HTTPS",
          "Encrypted bytes on both HTTP and HTTPS",
          "Only Ethernet MAC addresses",
          "Passwords hidden inside ICMP headers",
        ],
        correctIndex: 0,
        explanation:
          "Without TLS encryption, anyone capturing packets on the path can reconstruct the entire plaintext HTTP request and response.",
      },
    ],
  },
  {
    slug: "how-dns-works-resolution",
    number: "2.3",
    title: "How DNS Works: Recursive Resolution, Caching & Poisoning",
    subtitle:
      "Follow a domain lookup from browser cache → OS → Recursive Resolver → Root → TLD → Authoritative Name Server, plus TTL and DNS Cache Poisoning.",
    readTime: "7 min read",
    hook: "TCP and IP only understand numeric addresses like 104.21.45.12, yet humans type cyberwallah.in. Who translates names into IPs in 20 milliseconds—and how can an attacker hijack that phonebook?",
    analogy: {
      title: "Calling a Receptionist Who Asks Three Directories",
      body: "You want to reach Dr. Rao's desk number. First you check sticky notes on your monitor (Browser/OS cache). Missing? You call the front-desk receptionist (Recursive Resolver). The receptionist doesn't know every office in India, so they call National HQ (Root '.') who says 'Try .in Directory (TLD)', who says 'Ask Cyberwallah's office desk (Authoritative NS)'—and once found, everyone saves the number on a sticky note until the TTL timer expires.",
    },
    jargonDecoder: [
      {
        term: "What is a Recursive Resolver?",
        plainEnglish:
          "Your ISP, corporate DNS, or public resolver (1.1.1.1 / 8.8.8.8) that does all the multi-step Root → TLD → Authoritative legwork on your laptop's behalf.",
      },
      {
        term: "What is TTL (Time To Live)?",
        plainEnglish:
          "A countdown timer (in seconds, like 300s) attached to a DNS answer saying how long resolvers and browsers may cache that IP before re-checking.",
      },
      {
        term: "What is DNS Cache Poisoning?",
        plainEnglish:
          "An attack where fake DNS replies trick a resolver into storing the wrong IP address for a real domain—silently redirecting thousands of users to a lookalike phishing server.",
      },
    ],
    sections: [
      {
        heading: "1. Step-by-Step: Local Caches Before Leaving Your Laptop",
        body: "When you visit https://api.cyberwallah.in, your OS does not blast the internet immediately. First, the browser checks its own in-memory DNS cache. Second, it asks the OS DNS cache and checks the local hosts file (/etc/hosts on macOS/Linux, or C:\\Windows\\System32\\drivers\\etc\\hosts on Windows—often abused by malware to hijack banking domains locally!). Only on a cache miss does your machine fire a UDP port 53 query to its Recursive Resolver.",
        exampleTitle: "Local Lookup Order Before Network Traffic",
        exampleCode:
          "1. Browser DNS Cache (fastest, inside Chrome/Firefox RAM)\n2. OS Cache + /etc/hosts file (local manual overrides)\n3. UDP Port 53 Query → Configured Recursive Resolver (e.g. 1.1.1.1 or router)",
      },
      {
        heading: "2. The Global DNS Hierarchy: Root → TLD → Authoritative",
        body: "If the Recursive Resolver (say 8.8.8.8) also lacks a cached answer, it walks three tiers using iterative queries: (1) Ask one of 13 logical Root Name Server clusters ('.') → replies 'I don't know api.cyberwallah.in, ask the .in TLD servers'. (2) Ask the .in Top-Level Domain (TLD) server → replies 'cyberwallah.in uses Cloudflare's Authoritative Name Servers'. (3) Ask the Authoritative Name Server → finally returns the true IP address with a TTL.",
        exampleTitle: "Tracing dig +trace api.cyberwallah.in",
        exampleCode:
          "Browser/OS → Recursive Resolver (8.8.8.8)\n  ├─ Ask Root Server (.)          → 'Go to .in TLD server'\n  ├─ Ask TLD Server (.in)         → 'Go to ns1.cloudflare.com'\n  └─ Ask Authoritative NS         → 'api.cyberwallah.in = 104.21.45.12 (TTL 300s)'\nResolver caches answer for 300s & replies to Browser.",
        highlight:
          "Because UDP port 53 is connectionless and fast, DNS resolution typically finishes in a single tiny round trip when cached.",
      },
      {
        heading: "3. Caching, TTL Trade-offs & DNS Security (DNSSEC / DoH)",
        body: "Classic UDP DNS travels unencrypted and unauthenticated! In DNS Spoofing or Cache Poisoning, an attacker races forged UDP responses containing a malicious IP. If a resolver trusts that forged packet and caches it for TTL=86400s (24 hours), every user on that ISP goes to the attacker's site. Defenses include DNSSEC (cryptographic signatures proving DNS records weren't tampered with) and DoH/DoT (DNS over HTTPS/TLS, hiding your queries from public Wi-Fi eavesdroppers).",
        exampleTitle: "Classic DNS vs. Hardened DNS",
        exampleCode:
          "Plain UDP/53:       Fast, plaintext, forgeable without extra checks\nDoH (HTTPS/443):    Encrypts user → resolver queries against Wi-Fi sniffers\nDNSSEC:             Cryptographically signs DNS records to block poisoning",
      },
    ],
    keyTakeaway:
      "DNS resolves names via Browser/OS caches → Recursive Resolver → Root → TLD → Authoritative Name Server, caching answers for TTL seconds—making DNSSEC and DoH critical defenses against cache poisoning and snooping.",
    relatedGlossarySlugs: ["dns", "dns-spoofing", "dnssec", "dns-exfiltration"],
    relatedCaseSlugs: ["emudhra-weak-ca-keys", "polymarket-debugbear-script-hijack"],
    quiz: [
      {
        id: "2-3-q1",
        question:
          "Which DNS server holds the final, authoritative IP address for a specific domain like cyberwallah.in?",
        options: [
          "The domain's Authoritative Name Server",
          "The Root Name Server (.)",
          "Your browser's JavaScript runtime",
          "The ARP table on your Wi-Fi card",
        ],
        correctIndex: 0,
        explanation:
          "Root points to the TLD (.in), and the TLD points to the Authoritative Name Server, which stores the actual DNS zone records.",
      },
      {
        id: "2-3-q2",
        question:
          "What does TTL = 300 on a DNS response tell recursive resolvers?",
        options: [
          "Cache this IP answer for 300 seconds before querying the authoritative server again",
          "Drop the packet after 300 router hops",
          "Retry the TCP handshake 300 times",
          "Encrypt the packet with a 300-bit key",
        ],
        correctIndex: 0,
        explanation:
          "DNS TTL (Time To Live) controls how many seconds a cached DNS record remains valid, unlike IP header TTL which counts router hops.",
      },
      {
        id: "2-3-q3",
        question:
          "Why does DNSSEC exist alongside DoH (DNS over HTTPS)?",
        options: [
          "DoH encrypts queries in transit between client and resolver, while DNSSEC cryptographically signs records so poisoned answers are rejected",
          "DNSSEC replaces IPv4 addresses with MAC addresses",
          "DoH disables browser caching permanently",
          "Both are exclusively used for email attachments",
        ],
        correctIndex: 0,
        explanation:
          "Encryption in transit (DoH/DoT) hides what sites you visit; DNSSEC ensures the DNS data itself hasn't been forged.",
      },
    ],
  },
  {
    slug: "major-dns-records-and-security",
    number: "2.4",
    title: "Major DNS Records (A, AAAA, CNAME, MX, NS, TXT, PTR) & Spoofing Defense",
    subtitle:
      "Decode the 7 DNS record types powering web, cloud delegation, email delivery, and reverse lookups—plus how TTL, SPF, DKIM, DMARC, and PTR stop domain spoofing.",
    readTime: "8 min read",
    hook: "How does a domain point web traffic to AWS, let another team manage api.yourdomain.com on Route 53, route Gmail separately, prove reverse-DNS trust before landing in Primary Inboxes, and block forged ceo@company.com emails?",
    analogy: {
      title: "A Building Directory Sign with Different Departments",
      body: "On an office lobby board: 'Lobby Front Desk → Room 104' (A/AAAA record), 'VIP Alias → Ask Lobby Front Desk' (CNAME), 'Mailroom Drop-off → Priority 10 Dock' (MX), 'Backend Wing → Ask Route 53 Desk' (NS delegation), 'Caller ID Reverse Lookup' (PTR), and 'Verified Courier ID Rules' (TXT with SPF/DKIM/DMARC).",
    },
    jargonDecoder: [
      {
        term: "Why is IPv6 DNS called AAAA ('Quad-A')?",
        plainEnglish:
          "An A record stores one 32-bit IPv4 address. IPv6 addresses are 128 bits long—literally 4 × 32 bits—so engineers named the IPv6 record AAAA (4× A).",
      },
      {
        term: "What is CNAME vs. NS Delegation?",
        plainEnglish:
          "CNAME aliases one hostname to another hostname (like blog.site.com → hashnode.network). NS delegates an entire domain or subdomain's DNS management to another provider (e.g. apex on Netlify, api. on AWS Route 53).",
      },
      {
        term: "What is a PTR (Pointer / Reverse DNS) Record?",
        plainEnglish:
          "The exact opposite of A/AAAA: given an IP address, PTR returns its hostname. Only the owner of the IP block (like AWS or your ISP)—never just the domain owner—can configure PTR records.",
      },
    ],
    sections: [
      {
        heading: "1. Web & Routing Records: A, AAAA, TTL, CNAME & NS Delegation",
        body: "An A record maps a domain (apex cyberwallah.in or subdomain api.cyberwallah.in) to a 32-bit IPv4 address, while AAAA maps to 128-bit IPv6 (4 × 32 = AAAA). Attaching multiple A records to one hostname supports basic failover and load balancing. Every record carries a TTL (seconds): with TTL=3600 (1 hour), resolvers cache the IP from memory—even if you delete or swap a record, cached clients keep receiving the old IP until those TTL seconds expire! Meanwhile, a CNAME record maps one hostname to another hostname (that target must itself resolve to an A/AAAA or CNAME so browsers don't deadlock), and NS records tell resolvers which Name Servers are authoritative—allowing NS Delegation where your main site lives in Netlify DNS while api.yourdomain.com uses NS records pointing to AWS Route 53.",
        exampleTitle: "A, AAAA, CNAME & Subdomain NS Delegation in Action",
        exampleCode:
          "cyberwallah.in.       A  (TTL 3600) 13.127.81.148  &  13.127.81.149  (Load balance / failover)\ncyberwallah.in.       AAAA          2606:4700:3033::6815:2d0c           (32-bit × 4 = 128-bit IPv6)\nblog.cyberwallah.in.  CNAME         hashnode.network.                   (Target must have A/AAAA!)\napi.cyberwallah.in.   NS            ns-101.awsdns-12.com.               (Delegated to Route 53)",
        highlight:
          "Testing tip: Lower TTL to 10–60 seconds *before* a server migration so old cached IPs clear rapidly; remember dangling CNAMEs pointing to deleted cloud buckets cause subdomain takeovers!",
      },
      {
        heading: "2. Mail Routing: MX Records, Priority Numbers & SMTP Flow",
        body: "Email never goes to your website's A record. When bob@gmail.com emails hello@cyberwallah.in, Gmail's mail server queries your domain's MX (Mail Exchange) records. Each MX entry carries a numeric priority/preference—lower number means higher priority (Priority 0 or 10 is tried before Priority 20 or 50, while equal numbers load-balance). Notice MX records store *hostnames* (like smtp.secureserver.net), NEVER raw IP addresses, because mail providers rotate IPs behind the scenes. Gmail takes the lowest-priority MX hostname, runs a fresh A/AAAA lookup to learn its IP, opens an SMTP connection on Port 25 to deliver the message, and your inbox client syncs it via IMAP/POP3.",
        exampleTitle: "End-to-End Email Delivery Trace Using MX Records",
        exampleCode:
          "1. bob@gmail.com sends mail → hello@cyberwallah.in\n2. Gmail queries MX for cyberwallah.in → gets Priority 10: smtp.mailhost.net, Priority 20: backup.mailhost.net\n3. Gmail picks Priority 10 (lowest value = highest priority; falls back to 20 if down)\n4. Gmail queries A record of smtp.mailhost.net → gets 64.202.168.12\n5. Gmail opens SMTP (Port 25) to deliver mail → Your app syncs inbox via IMAP/POP3",
      },
      {
        heading: "3. Anti-Spoofing Trust Checks: PTR (Reverse DNS), SPF, DKIM & DMARC",
        body: "Before trusting an incoming email, receiving mail providers run two layers of DNS checks. First comes PTR (Forward-Confirmed Reverse DNS): Gmail looks up the PTR record of the sender SMTP IP to find a hostname, then resolves that hostname's A record—if both IPs don't match, the email fails trust checks even if a missing PTR doesn't break normal websites. Notice an attacker who rents their own VPS owns that IP and can fake its PTR string, but they still fail the A-record match! Next come TXT records: TXT entries hold arbitrary verification strings plus SPF (listing authorized CIDR IP ranges, e.g. 64.202.168.0/24—catching an unauthorized sender IP like 11.22.33.44), DKIM cryptographic keys, and DMARC policies (p=reject).",
        exampleTitle: "How Reverse PTR + SPF Stop Impersonation",
        exampleCode:
          "Check 1 (PTR rDNS): Sender IP 11.22.33.44 → PTR says mail.victim.com → A lookup on mail.victim.com returns 64.202.168.1 ≠ 11.22.33.44 (MISMATCH → Spam/Block!)\n\nCheck 2 (SPF TXT):  victim.com TXT \"v=spf1 include:_spf.mailhost.net -all\"\n                    → mailhost.net TXT allows 64.202.168.0/24 → Attacker 11.22.33.44 FAILS!\n\nCheck 3 (DKIM + DMARC): _dmarc.victim.com TXT \"v=DMARC1; p=reject; rua=mailto:sec@victim.com\"",
      },
    ],
    keyTakeaway:
      "A/AAAA map names to IPv4/IPv6 with TTL caching, CNAME aliases hostnames, NS delegates zones/subdomains, MX picks lowest-priority mail hostnames for SMTP Port 25, PTR verifies IP-to-domain ownership, and TXT powers SPF/DKIM/DMARC.",
    relatedGlossarySlugs: ["dns", "spoofing", "dnssec", "hashing"],
    relatedCaseSlugs: ["whatsapp-parivahan-apk-scam", "salesforce-gainsight-oauth-abuse"],
    quiz: [
      {
        id: "2-4-q1",
        question:
          "A domain publishes MX 10 mail1.host.com and MX 20 mail2.host.com. Which server does a sender try first, and why does MX hold hostnames instead of IPs?",
        options: [
          "mail1.host.com (lowest number = highest priority), and hostnames let the mail provider rotate underlying IPs without breaking your DNS settings",
          "mail2.host.com (highest number = highest priority)",
          "Both simultaneously over UDP port 53",
          "Neither—email uses the web server's AAAA record",
        ],
        correctIndex: 0,
        explanation:
          "In MX records, lower preference numbers mean higher priority, and hostnames decouple your DNS from mail-provider IP rotations.",
      },
      {
        id: "2-4-q2",
        question:
          "An attacker rents a cloud VM (11.22.33.44), edits their IP's PTR record to 'mail.bank.com', and sends a fake email. How does the receiving mail server catch the spoof?",
        options: [
          "Forward-confirmed rDNS checks the A record of mail.bank.com (controlled by the real bank), sees it does not point back to 11.22.33.44, and SPF also rejects the unauthorized IP",
          "Wait for HTTP 304 caching",
          "Only the browser hosts file can read PTR records",
          "DNS automatically converts PTR records into CNAMEs",
        ],
        correctIndex: 0,
        explanation:
          "IP owners control PTR, but only the domain owner controls A records and SPF TXT policies—mismatch catches impersonators immediately.",
      },
      {
        id: "2-4-q3",
        question:
          "Suppose your main frontend DNS is on Netlify, and you want api.yoursite.com managed inside AWS Route 53 by the backend team. Which record makes this delegation possible?",
        options: [
          "Adding NS records for api.yoursite.com inside Netlify pointing to Route 53's name servers",
          "Adding a PTR record on the client laptop",
          "Changing AAAA TTL to 0",
          "Setting p=reject inside MX records",
        ],
        correctIndex: 0,
        explanation:
          "NS delegation hands off authority for a subdomain (api.) to a completely separate DNS provider.",
      },
    ],
  },
  {
    slug: "http-overview-and-evolution",
    number: "2.5",
    title: "HTTP Overview & Evolution: From HTTP/0.9 & 1.0 to Keep-Alive HTTP/1.1",
    subtitle:
      "Break down what HyperText Transfer Protocol actually means, why HTTP is stateless and media-independent, and why HTTP/1.1 Keep-Alive replaced per-request TCP handshakes—plus why Pipelining failed.",
    readTime: "7 min read",
    hook: "Modern browsers load 40+ images, CSS, and API calls per page. Yet HTTP/0.9 couldn't even send JSON or PDFs, HTTP/1.0 opened and closed a fresh TCP connection for every single icon, and HTTP/1.1 Pipelining failed so badly browsers disabled it!",
    analogy: {
      title: "Hanging Up After Every Question vs. Keeping One Phone Line Open",
      body: "HTTP/1.0 is like calling a friend, asking one question, immediately hanging up (TCP FIN), then redialing 40 times for 40 questions. HTTP/1.1 Keep-Alive stays on the same open call. Pipelining tried shouting 3 questions rapidly without pausing—only to realize your friend still had to answer Question 1 in full before saying a single word about Question 2 or 3!",
    },
    jargonDecoder: [
      {
        term: "What does HyperText Transfer Protocol mean?",
        plainEnglish:
          "HyperText = text containing clickable hyperlinks (<a href>) linking to other documents across servers. Transfer = moving files client ↔ server. Protocol = strict formatting rules both sides understand regardless of programming language.",
      },
      {
        term: "Why is HTTP 'Media-Independent' and 'Stateless'?",
        plainEnglish:
          "HTTP/0.9 lacked headers so it only returned HTML. HTTP/1.0 added Content-Type headers so HTTP can carry JSON, PDFs, audio, or video (media-independent). Stateless means servers forget each request immediately once replied, so clients resend auth cookies/headers every time.",
      },
      {
        term: "What is HTTP/1.1 Keep-Alive vs. Pipelining?",
        plainEnglish:
          "Keep-Alive reuses one TCP connection sequentially. Pipelining sends multiple requests back-to-back without waiting—but responses must STILL return strictly in order, causing Head-of-Line blocking.",
      },
    ],
    sections: [
      {
        heading: "1. Core Properties: Language-Agnostic, Media-Independent & Stateless",
        body: "HTTP sits at the Application Layer (on top of TCP or QUIC), acting as a universal contract so a JavaScript browser talks seamlessly to a Python FastAPI, Go, or Node.js backend. Notice HTTP itself does NOT encrypt bytes (that requires wrapping it in TLS → HTTPS) and does NOT guarantee packet delivery on its own—it relies entirely on TCP (or QUIC) underneath. Because HTTP is stateless, a server forgets GET /profile the instant it finishes replying, which is why every authenticated call must re-send Cookie or Authorization headers. Since HTTP/1.0 introduced Content-Type headers (fixing HTTP/0.9's HTML-only limitation), HTTP can transport any media: JSON, XML, PDFs, images, audio, and video.",
        exampleTitle: "HTTP/0.9 → HTTP/1.0 → HTTP/1.1 Evolution",
        exampleCode:
          "HTTP/0.9 (1991): No headers, GET only, HTML responses only\nHTTP/1.0 (1996): Added Headers (Content-Type, optional Connection: keep-alive) · Default = new TCP per asset!\nHTTP/1.1 (1997): Persistent Keep-Alive by default + mandatory Host: header for virtual hosting",
      },
      {
        heading: "2. HTTP/1.0 Per-Request Connections vs. HTTP/1.1 Keep-Alive",
        body: "By default, HTTP/1.0 performed a full TCP 3-way handshake, requested one file, received the response, and tore down the socket immediately—wasting CPU, memory, and round-trip latency across 30+ page assets (unless the client manually added an optional Connection: keep-alive header). HTTP/1.1 inverted the default: persistent keep-alive connections stay open across sequential requests, reusing one warmed-up TCP + TLS connection and keeping cwnd open. HTTP/1.1 also mandated the Host: header so a single cloud IP could serve dozens of distinct domains cleanly.",
        exampleTitle: "Reusing One Persistent Socket in HTTP/1.1",
        exampleCode:
          "HTTP/1.0 (Default): [Handshake → GET /a → Close] [Handshake → GET /b → Close] [Handshake → GET /c → Close]\nHTTP/1.1 (Default): [Handshake → GET /a → 200 OK → GET /b → 200 OK → GET /c → 200 OK → Idle Close]",
        highlight:
          "Even today, browsers still emit Connection: keep-alive on HTTP/1.1 requests just in case an intermediate proxy or load balancer speaks legacy HTTP/1.0.",
      },
      {
        heading: "3. Why HTTP/1.1 Pipelining Failed (Intro to Head-of-Line Blocking)",
        body: "In plain HTTP/1.1, a client normally waits for Response #1 before sending Request #2. HTTP/1.1 introduced Pipelining so browsers could fire GET /index.html, GET /image.jpg, and GET /about.html back-to-back without pausing. However, the server MUST reply in exact FIFO order: if /index.html takes 2 seconds to generate, finished /image.jpg and /about.html bytes sit completely stalled behind it (Head-of-Line Blocking). Worse, broken middleboxes corrupted pipelined streams—so every modern browser disabled pipelining by default.",
        exampleTitle: "Why Pipelining Still Stalled",
        exampleCode:
          "Sent together: GET /index.html (slow DB), GET /image.jpg (ready!), GET /about.html (ready!)\nReply rule:    MUST return /index.html first → /image.jpg & /about.html BLOCKED behind it!",
      },
    ],
    keyTakeaway:
      "HTTP is a stateless, media-independent Application-layer contract built on TCP/QUIC; HTTP/1.1 replaced HTTP/1.0's per-request handshakes with default Keep-Alive connections, while Pipelining failed due to strict FIFO Head-of-Line blocking.",
    relatedGlossarySlugs: ["http-https", "tcp-3-way-handshake", "cookies-security-flags"],
    relatedCaseSlugs: ["oracle-ebs-cve-2026-101767-sqli", "polymarket-debugbear-script-hijack"],
    quiz: [
      {
        id: "2-5-q1",
        question:
          "What major limitation existed in HTTP/0.9 that HTTP/1.0 solved by introducing HTTP headers?",
        options: [
          "HTTP/0.9 lacked Content-Type and other headers, meaning clients could only assume HTML responses instead of JSON, PDFs, or media",
          "HTTP/0.9 only ran on UDP port 53",
          "HTTP/0.9 forced TLS 1.3 encryption",
          "HTTP/0.9 assigned MAC addresses automatically",
        ],
        correctIndex: 0,
        explanation:
          "Introducing Content-Type and HTTP headers in 1.0 made HTTP truly media-independent across JSON, XML, images, audio, video, and PDFs.",
      },
      {
        id: "2-5-q2",
        question:
          "Why did browsers disable HTTP/1.1 Pipelining by default even though it sent requests without waiting?",
        options: [
          "Responses still had to return strictly in FIFO order—causing Head-of-Line blocking behind any slow first request—and buggy proxies broke streams",
          "Pipelining deleted the Host header",
          "Pipelining turned off DNS caching",
          "Pipelining only worked on localhost",
        ],
        correctIndex: 0,
        explanation:
          "Sending requests back-to-back didn't stop a slow Response #1 from blocking Response #2 and #3 on the wire.",
      },
      {
        id: "2-5-q3",
        question:
          "What does 'HTTP is stateless' mean for web security?",
        options: [
          "Each request must explicitly carry authentication proof like a Cookie or Bearer token because HTTP forgets past requests",
          "Servers cannot store anything in databases",
          "TCP sockets cannot stay open for more than 1 packet",
          "Status codes are randomized on every request",
        ],
        correctIndex: 0,
        explanation:
          "Because HTTP carries no built-in login memory, protecting session cookies (HttpOnly, Secure) and Bearer tokens from XSS/sniffing is critical.",
      },
    ],
  },
  {
    slug: "http-request-response-structure",
    number: "2.6",
    title: "HTTP Request & Response Structure, Headers & ETag 304 Flow",
    subtitle:
      "Dissect real HTTP/1.1 requests and responses line-by-line—methods, Host vs. Referer, Content-Length byte boundaries, ETag / 304 Not Modified caching, status codes, and security headers.",
    readTime: "8 min read",
    hook: "When Chrome calls an API, what exact text hits the wire? Reading DevTools Request and Response Headers reveals how servers tell apart two domains sharing one IP, how Content-Length marks message boundaries, and how ETag + 304 Not Modified saves bandwidth!",
    analogy: {
      title: "An Official Envelope + Hash Receipt for Repeated Visits",
      body: "An HTTP Request is an envelope with an Action Line ('GET /api/v1/public/randomusers?page=1 HTTP/1.1'), Metadata Stickers (Host, Cookie, Referer, Accept-Encoding), a blank separator line, and optional body. On repeat requests, your browser flashes an ETag receipt ('If-None-Match: abc123'); if nothing changed, the server replies '304 Not Modified' with zero body—saving the entire payload transfer!",
    },
    jargonDecoder: [
      {
        term: "Host vs. Referer Header: What is the difference?",
        plainEnglish:
          "Host states the target domain name (crucial when multiple sites share one server IP). Referer tells the server the exact full page path (e.g. /test or /checkout) that triggered the API call.",
      },
      {
        term: "Why is Content-Length critical in HTTP/1.1?",
        plainEnglish:
          "Over a persistent keep-alive TCP socket sending back-to-back payloads, Content-Length (e.g., 10,757 bytes) tells the client the exact byte count where one JSON response ends and the next begins.",
      },
      {
        term: "What are ETag and If-None-Match (304 Not Modified)?",
        plainEnglish:
          "An ETag is a fingerprint hash generated by the server for a response. On your second request, the browser sends If-None-Match: <ETag>; if the hash still matches, the server returns 304 Not Modified with NO response body, saving bandwidth.",
      },
    ],
    sections: [
      {
        heading: "1. Dissecting a Real HTTP/1.1 Request Line & Headers",
        body: "Opening Chrome DevTools and clicking Copy Request Headers shows HTTP's clean structure: (1) Request Line = Method (GET/POST/PUT/DELETE) + Path & Query String (?page=1&limit=10 separated by &) + Protocol Version (HTTP/1.1). (2) Request Headers: Accept-Encoding lists compression client supports (gzip, deflate, br, zstd); Accept tells the server you expect application/json; User-Agent names the OS/browser (historically stuffed with Mozilla/WebKit/Chrome quirks from the browser wars); Cookie attaches stored site cookies; Host identifies the domain when shared servers host api1, api2, and api3 on one IP; and Referer reveals which page route initiated the call. After one blank CRLF line follows any optional JSON/form body.",
        exampleTitle: "Annotated Real HTTP/1.1 Request",
        exampleCode:
          "GET /api/v1/public/randomusers?page=1&limit=10 HTTP/1.1\nHost: api.freeapi.app                    ← Which domain on shared IP\nReferer: https://api.freeapi.app/test    ← Exact page that triggered call\nAccept: application/json                 ← Response format expected\nAccept-Encoding: gzip, deflate, br, zstd ← Compression algorithms supported\nConnection: keep-alive                   ← Keep TCP open across HTTP/1.0 proxies\nCookie: sid=sess_991a                    ← Browser auto-attaches matching cookies\nUser-Agent: Mozilla/5.0 ... Chrome/131.0",
        highlight:
          "Security warning: NEVER put passwords or API secrets inside GET query strings (?token=secret) because URLs get saved in browser history, proxy logs, and Referer headers!",
      },
      {
        heading: "2. Response Line, Status Codes & Content-Length Boundaries",
        body: "The server replies with Status Line = Protocol (HTTP/1.1) + 3-digit Code (200) + Reason (OK), followed by Response Headers: Server (e.g. nginx), Date, Content-Type (application/json), Content-Length (exact body byte length—say 10,757 bytes—so parsers know precisely where the response finishes on a reused TCP stream), plus security/rate-limit/CORS headers (Access-Control-Allow-Origin). Watch the difference between 401 Unauthorized ('log in first') and 403 Forbidden ('logged in, access denied') when testing APIs for authorization bugs!",
        exampleTitle: "Annotated Real HTTP/1.1 Response",
        exampleCode:
          "HTTP/1.1 200 OK\nServer: nginx\nContent-Type: application/json\nContent-Length: 10757        ← Exact 10,757-byte boundary for the JSON body\nConnection: keep-alive\nETag: \"w/9f81c2b3a4\"         ← Fingerprint hash of this response\n\n{ \"statusCode\": 200, \"data\": ... }",
      },
      {
        heading: "3. Bandwidth Optimization with ETag → 304 Not Modified & Security Headers",
        body: "Look closely at what happens when you hit the same GET endpoint twice: on Call #1, the server computes the JSON response, generates an ETag hash (e.g. \"w/9f81c2\"), and returns 200 OK + full JSON body. Your browser saves both the JSON and its ETag. On Call #2, the browser automatically adds If-None-Match: \"w/9f81c2\". The server checks whether its current data hashes to the exact same ETag—if unchanged, it replies HTTP/1.1 304 Not Modified with NO JSON body at all, telling the browser to reuse its local cache and slashing bandwidth. Finally, always harden response headers with HttpOnly + Secure + SameSite cookies, HSTS, and Content-Security-Policy (CSP).",
        exampleTitle: "ETag Caching Lifecycle & Hardened Security Headers",
        exampleCode:
          "Request #1: GET /users → Server computes ETag=\"w/9f81\" → Replies 200 OK + 10,757B JSON\nRequest #2: GET /users + If-None-Match: \"w/9f81\" → Match! → 304 Not Modified (0B body!)\n\nHardening Headers:\nSet-Cookie: session=xyz; HttpOnly; Secure; SameSite=Strict\nStrict-Transport-Security: max-age=31536000; includeSubDomains\nContent-Security-Policy: default-src 'self'",
      },
    ],
    keyTakeaway:
      "HTTP messages combine a start line, key-value headers (Host, Referer, Content-Length, ETag/If-None-Match), a blank line, and an optional body—knowing ETag 304 flows, exact byte boundaries, and 401 vs 403 makes web debugging and security audits effortless.",
    relatedGlossarySlugs: ["http-https", "cookies-security-flags", "jwt", "csrf", "cors"],
    relatedCaseSlugs: ["salesforce-gainsight-oauth-abuse", "polymarket-debugbear-script-hijack"],
    quiz: [
      {
        id: "2-6-q1",
        question:
          "How does ETag + If-None-Match save bandwidth when a browser requests the exact same unchanged API resource a second time?",
        options: [
          "The browser sends the previous ETag in If-None-Match; if unchanged, the server returns 304 Not Modified with zero JSON response body",
          "It compresses the TCP 3-way handshake into 1 packet",
          "It deletes the Content-Type header",
          "It switches HTTP from TCP to ICMP",
        ],
        correctIndex: 0,
        explanation:
          "304 Not Modified confirms the client's cached payload still matches the server's current ETag hash without re-transmitting kilobytes or megabytes of JSON.",
      },
      {
        id: "2-6-q2",
        question:
          "Two domains (api1.site.com and api2.site.com) live on the exact same server IP address. Which HTTP/1.1 request header lets the server route to the right domain, vs. which shows the page URL that initiated the call?",
        options: [
          "Host identifies the target domain; Referer reveals the originating page path",
          "User-Agent identifies the domain; Content-Length reveals the page path",
          "Accept identifies the domain; Date reveals the page path",
          "ETag identifies the domain; Cookie reveals the IP",
        ],
        correctIndex: 0,
        explanation:
          "Host separates virtual hosts sharing one IP, whereas Referer carries the originating URL path—making it unsafe to put secrets in URLs.",
      },
      {
        id: "2-6-q3",
        question:
          "What does the HttpOnly attribute on a Set-Cookie response header prevent?",
        options: [
          "Client-side JavaScript (document.cookie) from reading the session cookie during an XSS attack",
          "The browser from sending cookies over HTTPS",
          "The server from parsing JSON bodies",
          "The OS from caching DNS records",
        ],
        correctIndex: 0,
        explanation:
          "HttpOnly ensures only the browser's HTTP stack transmits the cookie—malicious scripts cannot steal it via document.cookie.",
      },
    ],
  },
  {
    slug: "http1-head-of-line-blocking",
    number: "2.7",
    title: "HTTP/1.1 Head-of-Line (HoL) Blocking & Slowloris DoS",
    subtitle:
      "Why strict first-in-first-out HTTP/1.1 queues stall behind one slow API call, why browsers open 6 parallel TCP sockets, and how Slowloris exploits idle sockets.",
    readTime: "6 min read",
    hook: "Even with HTTP/1.1 Keep-Alive, a single slow database report on /api/report freezes your CSS, logo, and button script behind it—unless browsers cheat by opening 6 separate connections.",
    analogy: {
      title: "One Single-File Grocery Checkout Lane",
      body: "Imagine one cashier lane where everyone has 2 items, except the first customer asks for a manual price check taking 5 seconds. Nobody behind them can check out until that first cart finishes! Opening 6 parallel checkout lanes (HTTP/1.1 browser limit) helps—until someone intentionally stands at all lanes taking 10 minutes to hand over a single coin (Slowloris).",
    },
    jargonDecoder: [
      {
        term: "What is HTTP/1.1 Head-of-Line (HoL) Blocking?",
        plainEnglish:
          "Because HTTP/1.1 text streams have no message IDs, responses on one TCP connection must return strictly in request order—so one slow response blocks everything queued behind it.",
      },
      {
        term: "Why did HTTP Pipelining fail?",
        plainEnglish:
          "HTTP/1.1 allowed sending Request 1, 2, 3 without waiting, but Response 2 STILL had to wait behind Response 1—and buggy proxies corrupted out-of-order bytes, so browsers disabled it.",
      },
      {
        term: "What is a Slowloris DoS attack?",
        plainEnglish:
          "An Application-layer attack that opens hundreds of HTTP/1.1 connections and drips one tiny incomplete header every few seconds, keeping server worker threads starved without massive bandwidth.",
      },
    ],
    sections: [
      {
        heading: "1. Why HTTP/1.1 Cannot Interleave Responses on One Socket",
        body: "HTTP/1.1 sends plain text bytes back-to-back over TCP. If a browser requests /api/slow-report (takes 2000ms) followed immediately by /app.js (takes 20ms) on the same socket, the server MUST wait until all bytes of /api/slow-report finish transmitting before writing a single byte of /app.js. Even HTTP/1.1 pipelining failed to fix this because there is no Stream ID telling the browser which chunk belongs to which file.",
        exampleTitle: "Single HTTP/1.1 Socket Stalled by Request #1",
        exampleCode:
          "t=0ms:    Browser sends GET /api/slow-report, then GET /app.js, GET /logo.png\nt=0–2000: Server waits on DB for /api/slow-report → /app.js & /logo.png STUCK!\nt=2005ms: /api/slow-report finishes → ONLY NOW does /app.js start sending.",
      },
      {
        heading: "2. The Browser Hack: 6 Parallel TCP Connections Per Domain",
        body: "To dodge Head-of-Line blocking, Chrome, Firefox, and Safari open up to 6 parallel TCP connections per origin domain (plus domain sharding like cdn1., cdn2.). It helps download 6 files simultaneously, at a steep price: 6 separate 3-way handshakes, 6 TLS handshakes, 6 TCP Slow Start ramps, and huge wasted server RAM.",
        exampleTitle: "The 6-Socket Cost on Server & Client",
        exampleCode:
          "Domain: cyberwallah.in → Browser opens Socket #1 .. Socket #6\nCost:   6 × TCP handshakes + 6 × TLS handshakes + 6 × Slow Start cwnd\nResult: Still hits a wall as soon as 7+ assets queue up!",
        highlight:
          "Try it yourself: open chrome://net-internals/#sockets while watching Wireshark. Re-calling an API keeps reusing the idle socket (no SYN packet); clicking 'Close idle sockets' immediately forces a brand-new TCP 3-way handshake on the next click!",
      },
      {
        heading: "3. Security Angle: Slowloris & Resource Exhaustion",
        body: "Because older HTTP/1.1 servers assign one thread or worker slot per open TCP connection, attackers weaponize partial HTTP/1.1 requests. In a Slowloris attack, an attacker sends GET / HTTP/1.1\\r\\nHost: target.com\\r\\n and intentionally omits the final blank \\r\\n line, sending X-a: b\\r\\n every 10 seconds to reset idle timeouts. With tiny bandwidth from a single laptop, all server worker slots lock up and real users get 503 Service Unavailable.",
        exampleTitle: "Inside a Slowloris Incomplete Request",
        exampleCode:
          "GET / HTTP/1.1\\r\\n\nHost: victim.example.com\\r\\n\nX-KeepOpen-1: 1\\r\\n   ...wait 10s...\nX-KeepOpen-2: 2\\r\\n   ...wait 10s... (never sends final blank \\r\\n!)",
        highlight:
          "Defense: Put event-driven reverse proxies (Nginx, Cloudflare) in front of app servers with strict header read timeouts and HTTP/2.",
      },
    ],
    keyTakeaway:
      "HTTP/1.1 lacks response multiplexing, causing Head-of-Line blocking on a single socket, forcing browsers into expensive 6-socket workarounds, and inspiring Slowloris connection-exhaustion DoS attacks.",
    relatedGlossarySlugs: ["http-https", "ddos", "proxy-server", "tcp-3-way-handshake"],
    relatedCaseSlugs: ["brontoo-cedge-jenkins-ransomware", "oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "2-7-q1",
        question:
          "Why can't an HTTP/1.1 server stream /logo.png simultaneously while /api/slow-report is still generating on the same TCP connection?",
        options: [
          "HTTP/1.1 sends raw sequential text streams with no Stream IDs to tag interleaved chunks",
          "TCP ports only accept PNG files on port 80",
          "DNS blocks parallel responses",
          "Keep-alive disables image transfers",
        ],
        correctIndex: 0,
        explanation:
          "Without frame headers and Stream IDs (introduced in HTTP/2), mixing two response bodies on one TCP byte stream would scramble both files.",
      },
      {
        id: "2-7-q2",
        question:
          "How did browsers work around HTTP/1.1 Head-of-Line blocking before HTTP/2?",
        options: [
          "Opening up to 6 parallel TCP connections per hostname, multiplying handshake and Slow Start overhead",
          "Compressing all JavaScript inside DNS TXT records",
          "Turning off TCP ACKs completely",
          "Switching automatically to UDP port 53",
        ],
        correctIndex: 0,
        explanation:
          "Opening 6 sockets per origin allowed 6 concurrent transfers at the cost of extra handshakes, memory, and congestion inefficiencies.",
      },
      {
        id: "2-7-q3",
        question:
          "How does a Slowloris attack take down an HTTP/1.1 server with minimal bandwidth?",
        options: [
          "By sending incomplete HTTP headers slowly so sockets never finish and legitimate users cannot get a connection slot",
          "By flooding 100 Gbps of UDP video packets",
          "By brute-forcing DNSSEC private keys",
          "By spoofing MAC addresses across the Atlantic fiber cable",
        ],
        correctIndex: 0,
        explanation:
          "Slowloris holds open maximum concurrent sockets using trickled partial headers—starving worker pools with almost zero traffic volume.",
      },
    ],
  },
  {
    slug: "http2-binary-frames-multiplexing",
    number: "2.8",
    title: "Why HTTP/2 Is a Binary Protocol: 9-Byte Frames & Multiplexing",
    subtitle:
      "Contrast HTTP/1.1's expensive line-by-line text parsing (\\r\\n splitting) against HTTP/2's fixed 9-octet binary frame headers and multiplexed Stream IDs.",
    readTime: "8 min read",
    hook: "Why did servers spend huge CPU scanning spaces, colons, and \\r\\n newlines on every HTTP/1.1 request and response—and how do fixed binary bit-fields inside HTTP/2 eliminate string traversal completely?",
    labId: "http1-vs-http2",
    labTitle: "Interactive Lab: HTTP/1.1 Blocking vs. HTTP/2 Multiplexing Race",
    labSubtitle:
      "Trigger a simultaneous load of a slow /api/report call alongside /app.js and /styles.css to watch HTTP/1.1 stall behind Request #1 while HTTP/2 interleaves binary frames across Streams 1, 3, and 5.",
    analogy: {
      title: "Reading Hand-Typed Letters vs. Fixed Barcode Packing Slips",
      body: "An HTTP/1.1 message is a multi-line text letter: your backend must scan character-by-character for spaces, colons, and blank lines just to figure out where the headers end and the body starts. HTTP/2 stamps every chunk with a fixed 9-byte binary shipping label—read 24 bits for exact byte length, 8 bits for type, 8 bits for flags, and 31 bits for Stream ID—requiring zero text scanning.",
    },
    jargonDecoder: [
      {
        term: "Why Was HTTP/1.1 Text Parsing Costly?",
        plainEnglish:
          "Servers received one big string blob: scan until \\r\\n, split on spaces to find [Method, Path, Version], loop line-by-line splitting on ':' until double \\r\\n\\r\\n signals headers ended, then read Content-Length bytes—on EVERY request.",
      },
      {
        term: "What Is the Fixed 9-Octet HTTP/2 Frame Header?",
        plainEnglish:
          "Every HTTP/2 frame starts with 9 fixed bytes (octets) on a continuous bit stream: Length (24 bits / 3 bytes), Type (8 bits: HEADERS=1, DATA=0), Flags (8 bits: END_STREAM, END_HEADERS), Reserved (1 bit = 0), and Stream ID (31 bits).",
      },
      {
        term: "What Rule Connects HEADERS and DATA Frames?",
        plainEnglish:
          "Both travel independently across the socket tagged by the same 31-bit Stream ID (e.g. Stream 1), but the HEADERS frame for a stream must always precede its DATA frame so the server knows where to route the payload.",
      },
    ],
    sections: [
      {
        heading: "1. HTTP/1.1 Text Traversal vs. HTTP/2 Fixed 9-Byte Binary Headers",
        body: "Under HTTP/1.1, a server receives a single text blob and parses it sequentially: read characters until the first \\r\\n, split by spaces into index [0]=POST, [1]=/api/v1/users/signup, [2]=HTTP/1.1, then scan every subsequent line splitting on ':' for key/value headers until hitting double \\r\\n\\r\\n before slicing exact Content-Length bytes (97 bytes) for the body. Browsers do the identical string traversal on responses! HTTP/2 scraps string scanning completely: every request splits into a HEADERS frame and optional DATA frames, each opening with a fixed 9-octet (72-bit) binary header. The server simply reads exact bit offsets—first 24 bits = payload length (e.g. 15 bytes or 47 bytes), next 8 bits = type (1=HEADERS, 0=DATA), next 8 bits = flags (END_HEADERS bit and END_STREAM bit), skip 1 reserved bit, next 31 bits = Stream ID.",
        exampleTitle: "Text Splitting (HTTP/1.1) vs. Direct Bit-Offset Reading (HTTP/2)",
        exampleCode:
          "HTTP/1.1 Text Parser:\n  Scan chars until \\r\\n → split(\" \") → [\"POST\", \"/api/v1/users/signup\", \"HTTP/1.1\"]\n  Loop lines until \\r\\n\\r\\n → split(\":\") → Read Content-Length (97 bytes)\n\nHTTP/2 Binary Stream (Continuous 0s & 1s on wire):\n  [24 bits: Length=15B] [8 bits: Type=1 (HEADERS)] [8 bits: Flags (END_HEADERS)] [1b R] [31b Stream=1]\n  [24 bits: Length=47B] [8 bits: Type=0 (DATA)]    [8 bits: Flags (END_STREAM)]  [1b R] [31b Stream=1]",
        highlight:
          "Note: Tables in RFC docs draw the 9-byte header in neat rows, but on the actual physical wire it travels as one continuous stream of bits—computers slice exact offsets at hardware speed!",
      },
      {
        heading: "2. True Multiplexing on a Single TCP + TLS Socket",
        body: "Because every HEADERS and DATA frame carries its own 31-bit Stream ID (clients use odd IDs like 1, 3, 5; servers use even IDs), the server interleaves ready chunks from Stream 3 (/styles.css) and Stream 5 (/app.js) right while Stream 1 (/api/report) is still waiting on a slow SQL query. If the HEADERS frame sets the END_STREAM flag = 1 (like a GET request with no body), the server knows immediately no DATA frame will follow; otherwise it pairs incoming Stream 1 DATA frames with Stream 1's earlier HEADERS frame.",
        exampleTitle: "Interleaved Wire Order Across Streams 1, 3 & 5",
        exampleCode:
          "Wire Stream → [Stream 1 HEADERS] [Stream 3 HEADERS] [Stream 3 DATA (END_STREAM=1) ✓]\n               [Stream 5 HEADERS] [Stream 5 DATA (END_STREAM=1) ✓] [Stream 1 DATA ✓]",
        highlight:
          "Important nuance: HTTP/2 eliminates HTTP-layer Head-of-Line blocking, though one dropped TCP packet still stalls TCP until retransmitted—which is why HTTP/3 (QUIC over UDP) went one step further!",
      },
      {
        heading: "3. Security Benefits & New Attack Vectors",
        body: "Binary framing closes classic HTTP/1.1 Request Smuggling tricks where front-end proxies and back-end servers disagreed on ambiguous text line endings, \\r\\n spacing, or duplicate Content-Length headers. Still, engineers must guard against HTTP/2-specific DoS bugs like Rapid Reset (CVE-2023-44487), where attackers open and immediately cancel thousands of streams with RST_STREAM frames.",
        exampleTitle: "HTTP/1.1 vs. HTTP/2 Security Trade-off",
        exampleCode:
          "Smuggling fixed: Exact 24-bit frame Length removes \\r\\n & Content-Length ambiguity\nNew watchout:    Configure max concurrent streams & monitor RST_STREAM floods",
      },
    ],
    keyTakeaway:
      "HTTP/2 is called a binary protocol because every frame opens with a fixed 9-octet binary header (24-bit Length, 8-bit Type, 8-bit Flags, 1-bit Reserved, 31-bit Stream ID)—ending costly text traversal while enabling single-socket multiplexing.",
    relatedGlossarySlugs: ["http-https", "quic-http3", "ssl-tls", "ddos"],
    relatedCaseSlugs: ["litellm-pypi-supply-chain", "oracle-ebs-cve-2026-101767-sqli"],
    quiz: [
      {
        id: "2-8-q1",
        question:
          "Instead of scanning for \\r\\n newlines, how many bits does an HTTP/2 endpoint read from the start of every frame to learn its exact payload byte length?",
        options: [
          "The first 24 bits (3 octets) of the fixed 9-octet frame header",
          "It splits on spaces until reaching Content-Length",
          "The last 8 bits after the JSON body",
          "It checks DNS TXT records",
        ],
        correctIndex: 0,
        explanation:
          "Every HTTP/2 frame begins with a fixed 9-byte binary header whose first 24 bits directly store payload length.",
      },
      {
        id: "2-8-q2",
        question:
          "What do the END_HEADERS and END_STREAM flags inside a HEADERS frame tell the server on a GET request?",
        options: [
          "No additional header continuation frames or request body DATA frames will follow for this Stream ID—the server can process the request right away",
          "The server must tear down the TCP connection immediately with FIN",
          "Switch back to HTTP/1.0 mode",
          "Compress the payload with DNSSEC",
        ],
        correctIndex: 0,
        explanation:
          "A GET request has no body, so setting both END_HEADERS=1 and END_STREAM=1 lets the server act immediately without waiting for DATA frames.",
      },
      {
        id: "2-8-q3",
        question:
          "What problem STILL affects HTTP/2 even after eliminating HTTP-layer Head-of-Line blocking?",
        options: [
          "TCP-layer Head-of-Line blocking—a single dropped TCP packet pauses all HTTP/2 streams on that connection until TCP retransmits it (solved by HTTP/3 QUIC)",
          "Browsers still cannot send POST requests in HTTP/2",
          "HTTP/2 requires 6 separate TCP sockets per asset",
          "DNS A records stop working under HTTP/2",
        ],
        correctIndex: 0,
        explanation:
          "TCP treats the multiplexed connection as one ordered byte stream, so packet loss still stalls every stream briefly—motivating QUIC/HTTP/3.",
      },
    ],
  },
  {
    slug: "http2-hpack-header-compression",
    number: "2.9",
    title: "HTTP/2 HPACK Header Compression, Huffman & Side-Channels",
    subtitle:
      "See how HPACK's 61-entry Static Table, synchronized FIFO Dynamic Table (62+), Huffman EOS bit-packing, and wire bit prefixes shrink ~800B headers down to a few integers without CRIME leaks.",
    readTime: "9 min read",
    hook: "In HTTP/1.1, fetching 50 icons repeats the exact same ~800 bytes of User-Agent, Host, and Accept headers 50 times! How does HPACK represent headers like ':method: GET' as a single number '2', compress literal strings below ASCII size with Huffman codes, and avoid GZIP side-channel leaks?",
    analogy: {
      title: "Shared Menu Numbers + Sticky-Note FIFO Queue at a Café",
      body: "Instead of spelling out full header strings repeatedly, client and server share a permanent 61-item Wall Menu (Static Table: #2 = ':method: GET', #5 = ':path: /index.html'). New custom headers get pushed onto the top of a synchronized sticky-note stack starting at #62 (FIFO Dynamic Table), while rare string characters get compact Huffman shorthand—turning Request #2 into just [2, 4, 63, 62]!",
    },
    jargonDecoder: [
      {
        term: "Lossless Compression vs. ASCII vs. Huffman Encoding",
        plainEnglish:
          "ASCII encodes every character into a fixed 8 bits ('s' = 8b, 'w' = 8b). HPACK Huffman encoding is a lossless dictionary optimized for HTTP traffic: ultra-common chars shrink ('s' = 5 bits, '2' = 5 bits, 'w' = 7 bits), while rare chars ('`' = 15 bits) take more.",
      },
      {
        term: "Static Table (1–61) vs. FIFO Dynamic Table (62+)",
        plainEnglish:
          "Static Table (1–61) is hardcoded in every HTTP/2 client/server. Custom/session headers go into a synchronized per-connection FIFO Dynamic Table starting at Index 62 (default ~4 KB cap), bumping older entries to 63, 64 and evicting oldest when full.",
      },
      {
        term: "How Does the Server Decode Bits? (RFC Bit Prefixes)",
        plainEnglish:
          "First bit = 1 → Indexed Header Field (look up table index directly). First 2 bits = 01 → Literal Header with Incremental Indexing (decode & insert at #62 in Dynamic Table; 6-bit index 0 = new custom header name). First 4 bits = 0001 → Never Indexed (keep secrets out of Dynamic Table!).",
      },
    ],
    sections: [
      {
        heading: "1. Header-Only Scope, Static Table (1–61) & Optional Huffman + EOS Padding",
        body: "First rule: HPACK applies strictly to HEADERS frames (both request and response headers), never DATA frames. Every HTTP/2 implementation hardcodes a 61-entry Static Table built from analyzing millions of web requests: Index 1 = :authority (value empty because domains vary per site!), Index 2 = :method: GET, Index 4 = :path: /, Index 5 = :path: /index.html, Index 8 = :status: 200. When a value isn't static (like ssw.in in :authority: ssw.in), the sender can optionally re-encode the ASCII bytes using HPACK's Huffman table (Appendix B)—where frequent HTTP characters like 's' (5 bits) or 'w' (7 bits) shrink below 8-bit ASCII—and pad any leftover partial final byte with EOS (all 1s) so lengths stay whole octets.",
        exampleTitle: "Encoding Request #1 (:method: GET, :path: /index.html, :authority: ssw.in)",
        exampleCode:
          "Static Matches: :method: GET → Index 2 | :path: /index.html → Index 5\nPartial Match:  :authority (Index 1) + Huffman(\"ssw.in\") [5+5+7+... bits + EOS 111111 padding = 5 bytes!]\nCustom Header:  x-server: express → Literal New Name (index 0) + Huffman strings",
        highlight:
          "Wait—why is EOS padding all 1s? Because Huffman codes vary in bit length (5, 7, 15 bits), appending all 1s rounds the final partial byte cleanly up to an 8-bit octet boundary!",
      },
      {
        heading: "2. Synchronized FIFO Dynamic Table (Index 62+) & Wire Bit Prefixes",
        body: "How does the server know whether a byte is a Static index, a Dynamic index, or a new literal string? By reading the leading prefix bits defined in RFC 7541: (1) Leading bit '1' (1xxxxxxx = Indexed Header Field): look up the 7-bit index in Static/Dynamic tables (10000010 = index 2 = GET). (2) Leading bits '01' (01xxxxxx = Literal with Incremental Indexing): after decoding, BOTH client and server push this entry onto index 62 of their FIFO Dynamic Table (4 KB default cap; older items slide to 63, 64...). Non-zero 6-bit index (01000001 = index 1) means Name is indexed (:authority), while index 0 (01000000) means both Name (x-server) and Value (express) follow as length-prefixed literals (with bit H=1 flagging Huffman). On Request #2, the entire header block collapses to [2, 4, 63, 62]!",
        exampleTitle: "Synchronized Dynamic Table FIFO Push & Request #2 Savings",
        exampleCode:
          "After Decoding Request #1 (FIFO order on BOTH Client & Server):\n  Index 62 → x-server: express        (Inserted second → sits at top!)\n  Index 63 → :authority: ssw.in       (Inserted first  → pushed to 63)\n\nRequest #2 (GET / on ssw.in with x-server: express):\n  Wire payload = Index 2 + Index 4 + Index 63 + Index 62  →  Just 4 tiny integers!",
      },
      {
        heading: "3. Security: Preventing CRIME Compression Side-Channels (Never Indexed)",
        body: "Earlier SPDY ran standard GZIP/DEFLATE across entire HTTP header blocks—causing the famous 2012 CRIME attack. Even encrypted under TLS, ciphertext preserves compressed payload length. If malicious script tricks your browser into making a cross-site request containing a guessed prefix alongside your secret Cookie: session=a91f, a matching substring compresses 1–2 bytes smaller, leaking secrets character-by-character! HPACK prevents cross-field substring matching and introduces Literal Header Field Never Indexed (0001xxxx) for Cookie, Authorization, and API keys—forbidding clients and proxies from storing secrets inside the Dynamic Table.",
        exampleTitle: "CRIME Length Oracle vs. HPACK Never Indexed",
        exampleCode:
          "GZIP/SPDY Bug:   Cookie: tok=k9 + guess ?t=k → matches & shrinks encrypted size (SECRET LEAKS!)\nHPACK Defense:   Normal repeated headers → 01xxxxxx (Dynamic Table Index 62+)\n                 Authorization / Cookie  → 0001xxxx (Never Indexed — never cached in Dynamic Table)",
      },
    ],
    keyTakeaway:
      "HPACK shrinks HTTP/2 HEADERS frames via a 61-entry Static Table, a synchronized FIFO Dynamic Table starting at 62, and EOS-padded Huffman coding decoded via strict bit prefixes (1, 01, 0001)—while Never-Indexed fields block CRIME-style compression leaks.",
    relatedGlossarySlugs: ["http-https", "cookies-security-flags", "session-hijacking", "encryption"],
    relatedCaseSlugs: ["salesforce-gainsight-oauth-abuse", "salesloft-drift-oauth-refresh-theft"],
    quiz: [
      {
        id: "2-9-q1",
        question:
          "After Request #1 sends :authority: ssw.in and then x-server: express (both with 01 incremental indexing), at which indices do they sit in the FIFO Dynamic Table?",
        options: [
          "x-server: express sits at index 62 (newest at top), pushing :authority: ssw.in down to index 63",
          "Index 1 and Index 2 (overwriting the Static Table)",
          "Index 61 and Index 62",
          "Neither is saved because HTTP/2 does not cache custom headers",
        ],
        correctIndex: 0,
        explanation:
          "Indices 1–61 belong permanently to the Static Table; the FIFO Dynamic Table begins at 62, always placing the freshest decoded header at 62 and shifting older ones downward.",
      },
      {
        id: "2-9-q2",
        question:
          "Why does HPACK Huffman encoding pad the end of an encoded string like 'ssw.in' with EOS all-1s bits before filling the Value Length byte count?",
        options: [
          "Because variable-length Huffman codes (5, 7, 15 bits) rarely align on exact 8-bit byte boundaries, so all-1s EOS bits pad the final partial byte cleanly",
          "Because TCP rejects any string containing a dot",
          "To force HTTP/1.1 fallback on older routers",
          "To double-encrypt cookies using ASCII",
        ],
        correctIndex: 0,
        explanation:
          "HPACK's Value Length field counts whole bytes (octets); appending EOS (1s) completes any trailing partial byte unambiguously.",
      },
      {
        id: "2-9-q3",
        question:
          "Why was naive GZIP header compression (in early SPDY) dangerous over TLS, and how does HPACK protect Authorization or Cookie headers?",
        options: [
          "Encrypted packet sizes exposed GZIP substring matches (CRIME attack); HPACK drops cross-field GZIP and marks sensitive headers 'Never Indexed' (0001xxxx) outside the Dynamic Table",
          "GZIP deleted TLS certificates; HPACK puts cookies into DNS TXT records",
          "GZIP converted TCP to UDP; HPACK enforces Stop-and-Wait ACKs",
          "GZIP disabled Static Tables globally",
        ],
        correctIndex: 0,
        explanation:
          "Never Indexed forbids clients and proxies from adding sensitive credentials into the shared Dynamic Table or compressing across attacker-supplied parameters.",
      },
    ],
  },
  {
    slug: "quic-protocol-and-http3",
    number: "2.10",
    title: "QUIC Protocol Overview (RFC 9000): Built-in TLS, UDP & Connection Migration",
    subtitle:
      "Learn why Google & the IETF designed QUIC in user space on top of UDP—integrating TLS directly, cutting handshakes to 1-RTT / 0-RTT, dodging protocol ossification, and surviving Wi-Fi to 5G switches seamlessly.",
    readTime: "8 min read",
    hook: "Walk out of your house from Wi-Fi onto 5G mobile data and every TCP download breaks because your Source IP changed. Why did Google build a brand-new Transport Layer protocol (QUIC, RFC 9000) in user space on top of UDP instead of just patching TCP?",
    analogy: {
      title: "A Wooden Cupboard + Separate Safe vs. A Built-In Fireproof Vault",
      body: "Classic TCP is an unlocked wooden cupboard: reliable at holding items, but if you want security you must buy a separate lockbox safe (TLS) and place it inside—and modifying the cupboard requires rebuilding every house's walls (OS kernel updates). QUIC is a modern pre-locked steel vault delivered directly with each app (User Space) that moves cleanly across addresses with one Connection ID.",
    },
    jargonDecoder: [
      {
        term: "What is QUIC (RFC 9000, May 2021)?",
        plainEnglish:
          "A modern Layer 4 Transport protocol created by Google and standardized by the IETF in 2021 as the foundation of HTTP/3. Even though it rides inside UDP, QUIC implements its own reliability, flow control, congestion control, and packet-loss recovery.",
      },
      {
        term: "What is Protocol Ossification?",
        plainEnglish:
          "The rigid freeze of internet infrastructure: routers and middleboxes inspect the IPv4 Protocol header (1=ICMP, 6=TCP, 17=UDP) and silently drop unfamiliar numbers—making it nearly impossible to deploy a brand-new IP protocol number directly.",
      },
      {
        term: "What is QUIC Connection Migration?",
        plainEnglish:
          "Switching networks (e.g. home Wi-Fi 192.168.1.5 → 5G cellular 12.13.14.16) without breaking an active connection, because QUIC identifies sessions by a persistent Connection ID instead of TCP's fragile IP+Port 4-tuple.",
      },
    ],
    sections: [
      {
        heading: "1. Built-In TLS & User-Space Architecture (No OS Updates Required)",
        body: "TCP was born in the 1980s when reliable delivery—not encryption—was the priority, so TCP itself carries raw plaintext byte streams and relies on a separate TLS layer bolted on top. QUIC bakes TLS directly into the transport protocol (via OpenSSL or BoringSSL), encrypting both payloads and most transport metadata by default. Just as critical: TCP lives inside your OS kernel (macOS, Windows, Linux), meaning upgrading TCP requires billions of machines to wait for OS updates. QUIC runs in User Space—shipped directly inside Chromium (net/quic), Edge, Nginx, and mobile apps—so updating Chrome instantly deploys QUIC upgrades with zero OS dependency.",
        exampleTitle: "TCP/IP Kernel Stack vs. QUIC User-Space Stack",
        exampleCode:
          "Classic HTTPS:  [ App (HTTP/1.1 or HTTP/2) ] → [ TLS ] → [ OS Kernel: TCP + IP ]\nHTTP/3 + QUIC:  [ App (HTTP/3 + QUIC w/ Built-in TLS in Chrome/Nginx) ] → [ OS: UDP + IP ]",
      },
      {
        heading: "2. Why QUIC Rides Over UDP (Protocol #17): Beating Ossification",
        body: "If QUIC is reliable and encrypted, why didn't engineers assign it its own new IPv4 Protocol number (say 80) right alongside ICMP (1), TCP (6), and UDP (17)? Because of Protocol Ossification: millions of 10-to-20-year-old ISP routers, NAT gateways, and corporate firewalls inspect IPv4 Protocol fields and automatically DROP unknown numbers. Waiting 10–20 years for global router hardware upgrades would stall the web. By encapsulating QUIC inside standard UDP datagrams (Protocol = 17), middleboxes forward packets happily while endpoints unwrap QUIC reliably.",
        exampleTitle: "Using UDP as a Vehicle Around Rigid Middleboxes",
        exampleCode:
          "Custom Protocol #80 directly on IP → Legacy ISP Router: 'Unknown protocol 80!' → DROPPED\nQUIC encapsulated in UDP (#17)   → Legacy ISP Router: 'Oh, standard UDP 17!' → FORWARDED ✓",
      },
      {
        heading: "3. 1-RTT Handshakes, 0-RTT Resumption & Connection Migration",
        body: "Classic HTTPS costs 2 full Round Trips before sending data (1 RTT for TCP SYN/SYN-ACK/ACK + 1 RTT for TLS ClientHello/ServerHello). Because QUIC embeds TLS inside its initial handshake, client and server exchange transport and crypto keys together in just 1 RTT! Better yet, once connected, the server issues a Session Ticket: on future reconnects, the client embeds encrypted safe requests (GET, HEAD, OPTIONS—never non-idempotent POST/DELETE due to replay risks) inside packet #1 for 0-RTT startup. Best of all, QUIC identifies connections using a persistent Connection ID rather than TCP's 4-tuple (Src IP, Src Port, Dst IP, Dst Port)—so walking off home Wi-Fi onto mobile data migrates seamlessly without dropping the session.",
        exampleTitle: "Handshake Latency & Wi-Fi → 5G Roaming Comparison",
        exampleCode:
          "TCP + TLS 1.2/1.3: 1 RTT (TCP 3-way) + 1 RTT (TLS) = 2 RTTs before HTTP data\nQUIC Fresh Setup:  1 RTT combined Transport + TLS Initial\nQUIC Return Visit: 0 RTT (Session Ticket + GET request in very first packet!)\n\nNetwork Switch (192.168.1.5 → 12.13.14.16):\n  TCP:  4-tuple breaks → socket reset, reconnect required\n  QUIC: Connection ID stays identical → Server continues seamlessly!",
        highlight:
          "HTTP/3 runs HTTP semantics over QUIC streams so one lost UDP packet only stalls the affected stream rather than every concurrent download on the socket.",
      },
    ],
    keyTakeaway:
      "QUIC (RFC 9000) modernizes Layer 4 transport in user space on top of UDP—integrating TLS directly, dodging router protocol ossification, cutting setup to 1-RTT/0-RTT, and keeping sessions alive across IP changes via Connection IDs.",
    relatedGlossarySlugs: ["quic-http3", "udp", "ssl-tls", "http-https", "tcp-3-way-handshake"],
    relatedCaseSlugs: ["polymarket-debugbear-script-hijack", "emudhra-weak-ca-keys"],
    quiz: [
      {
        id: "2-10-q1",
        question:
          "Why does QUIC encapsulate itself inside UDP (Protocol #17) instead of registering a brand-new IPv4 protocol number directly on IP?",
        options: [
          "To defeat protocol ossification—decade-old middleboxes and routers already forward UDP (#17) instead of dropping unfamiliar protocol numbers",
          "Because UDP has a 60-byte header with built-in TLS",
          "Because QUIC does not care if packets arrive in order",
          "Because DNS blocks IP protocol numbers above 10",
        ],
        correctIndex: 0,
        explanation:
          "Legacy NATs and firewalls drop unknown IP protocol numbers; wrapping QUIC inside UDP lets it cross the existing internet cleanly.",
      },
      {
        id: "2-10-q2",
        question:
          "What huge rollout advantage comes from implementing QUIC in User Space (e.g., inside Chrome and Nginx) rather than inside OS kernels?",
        options: [
          "Protocol updates deploy rapidly whenever the browser or web server updates—no waiting for users to install full OS upgrades",
          "Browsers no longer need IP addresses or DNS",
          "QUIC disables encryption on local Wi-Fi",
          "MAC addresses automatically become 128-bit",
        ],
        correctIndex: 0,
        explanation:
          "Because TCP lives inside OS kernels (Windows/Linux/macOS), changing TCP takes years of OS rollouts, whereas user-space QUIC updates with app releases.",
      },
      {
        id: "2-10-q3",
        question:
          "Why does walking from home Wi-Fi onto 5G cellular break a TCP download, whereas a QUIC session survives cleanly?",
        options: [
          "TCP tracks connections by the IP+Port 4-tuple (which breaks when your Source IP changes), while QUIC tracks sessions via a persistent Connection ID",
          "QUIC disables Source IPs inside IPv4 packets",
          "Cellular towers convert QUIC back into ICMP Echo requests",
          "TCP ports automatically reset every 5 seconds",
        ],
        correctIndex: 0,
        explanation:
          "QUIC's Connection Migration lets endpoints keep one logical Connection ID even as underlying client IP addresses and ports change.",
      },
    ],
  },
];

export const ALL_CURRICULUM_LESSONS: CurriculumLesson[] = [
  ...MODULE_1_LESSONS,
  ...MODULE_2_LESSONS,
];

export const CURRICULUM_MODULES = [
  {
    ...MODULE_1_META,
    lessons: MODULE_1_LESSONS,
  },
  {
    ...MODULE_2_META,
    lessons: MODULE_2_LESSONS,
  },
];

export function getLessonBySlug(slug: string): CurriculumLesson | undefined {
  return ALL_CURRICULUM_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getModuleForLessonSlug(slug: string) {
  return CURRICULUM_MODULES.find((mod) =>
    mod.lessons.some((lesson) => lesson.slug === slug)
  );
}
