export interface Lesson {
  id: string;
  stationId: string;
  title: string;
  content: string[];
  diagram?: string;
  xpReward: number;
  circuitKitMission?: string;
}

export const lessons: Lesson[] = [
  // Introduction Portal
  {
    id: "intro1",
    stationId: "station0",
    title: "Welcome to Amateur Radio",
    content: [
      "Welcome to Radio Wizardry! Amateur Radio (also called 'ham radio') is a hobby that lets you communicate wirelessly around the world.",
      "With a ham radio license, you can talk to people across town, across the country, or even across the globe!",
      "Ham radio operators help during emergencies, experiment with technology, make friends worldwide, and have fun.",
      "The FCC (Federal Communications Commission) regulates amateur radio in the United States and issues licenses to qualified operators.",
      "There are three license classes: Technician (entry level), General (intermediate), and Amateur Extra (highest level).",
      "This course will prepare you for the Technician exam - your first step into the exciting world of ham radio!"
    ],
    xpReward: 50,
  },
  {
    id: "intro2",
    stationId: "station0",
    title: "What is a Call Sign?",
    content: [
      "Every licensed ham radio operator receives a unique call sign from the FCC - this is your radio identity!",
      "U.S. call signs start with the letters K, N, W, or AA-AL. For example: W1AW, K6ABC, N2MH.",
      "When you talk on the radio, you must identify yourself by your call sign at the beginning and end of each conversation.",
      "You must also identify at least every 10 minutes during a conversation.",
      "Your call sign is yours to keep for life (with renewal every 10 years), and other operators will recognize you by it.",
      "Think of it like your username, but for radio waves!"
    ],
    xpReward: 50,
  },
  {
    id: "intro3",
    stationId: "station0",
    title: "Getting Your License",
    content: [
      "To get your Technician license, you must pass a 35-question multiple-choice exam with a score of 74% or better (26 correct).",
      "The exam costs $15 and is administered by volunteer examiners (VEs) at test sessions held regularly across the country.",
      "No Morse code required! The code requirement was eliminated in 2007.",
      "Once you pass, the FCC typically issues your license within a week, and you can start transmitting immediately!",
      "Your license is valid for 10 years and can be renewed for free.",
      "This course covers ALL topics on the exam: rules, operating procedures, electronics basics, safety, and radio wave fundamentals.",
      "Ready to learn? The quiz at the end will test your understanding of these introduction concepts!"
    ],
    xpReward: 50,
  },

  // Tower of Radio Waves
  {
    id: "waves1",
    stationId: "station1",
    title: "What Are Radio Waves?",
    content: [
      "Radio waves are a type of electromagnetic radiation, just like visible light, but with much longer wavelengths.",
      "They travel at the speed of light (186,000 miles per second!) and can carry information through the air.",
      "Radio waves are measured by their frequency (how many waves pass per second) in Hertz (Hz).",
      "Ham radio operators use various frequency bands, from HF (High Frequency) to VHF (Very High Frequency) and UHF (Ultra High Frequency)."
    ],
    diagram: "📡 ≈≈≈≈≈≈≈> 🌍",
    xpReward: 50,
    circuitKitMission: "Use your Circuit Whiz kit to build a simple dipole antenna. Observe how the length affects the frequency it can receive!"
  },
  {
    id: "waves2",
    stationId: "station1",
    title: "Frequency and Wavelength",
    content: [
      "Frequency (f) and wavelength (λ) are inversely related: as frequency increases, wavelength decreases.",
      "The formula is: wavelength = speed of light / frequency",
      "For example, a 146 MHz signal (common VHF band) has a wavelength of about 2 meters.",
      "Understanding this relationship helps you choose the right antenna for your frequency!"
    ],
    diagram: "High Frequency ≈≈≈≈≈ (short waves) vs Low Frequency ≈ ≈ ≈ (long waves)",
    xpReward: 50,
  },
  {
    id: "waves3",
    stationId: "station1",
    title: "Propagation Magic",
    content: [
      "Radio waves can travel in different ways: ground wave, sky wave, and line-of-sight.",
      "HF signals can bounce off the ionosphere and travel thousands of miles!",
      "VHF and UHF are mostly line-of-sight, meaning they work best when you can 'see' the other station.",
      "Atmospheric conditions, time of day, and solar activity all affect how far your signal travels."
    ],
    xpReward: 50,
  },
  {
    id: "waves4",
    stationId: "station1",
    title: "Bands, Band Plans & Privileges",
    content: [
      "Amateur radio frequencies are divided into 'bands' - specific ranges allocated for ham use.",
      "Technician class has full privileges on all bands above 30 MHz (VHF/UHF): 6m, 2m, 1.25m, 70cm, and higher.",
      "Limited HF privileges: portions of 80m, 40m, 15m, and 10m bands (CW and digital modes only on most).",
      "Band plans suggest usage - SSB voice on upper portion of band, CW on lower, FM repeaters at band edges."
    ],
    diagram: "HF: 80m|40m|15m|10m → VHF: 6m|2m → UHF: 1.25m|70cm",
    xpReward: 50,
  },
  {
    id: "waves5",
    stationId: "station1",
    title: "Antenna Fundamentals",
    content: [
      "Antennas convert electrical signals into radio waves (transmit) and radio waves into electrical signals (receive).",
      "A dipole antenna is a simple wire antenna that's half a wavelength long - one of the most common designs.",
      "Vertical antennas radiate equally in all horizontal directions - great for mobile and base stations.",
      "Beam antennas (like Yagis) focus signals in one direction for longer distance communications.",
      "The antenna is the most important part of your station - a good antenna makes a huge difference!"
    ],
    diagram: "Dipole: —·— | Vertical: | | Yagi: —·—[ ][ ]→",
    xpReward: 50,
  },
  {
    id: "waves6",
    stationId: "station1",
    title: "Feed Lines and Connectors",
    content: [
      "Feed lines (coaxial cable) carry RF energy between your radio and antenna.",
      "Common types: RG-8X, RG-58, LMR-400. Lower loss cables are better for longer runs.",
      "PL-259 (UHF connector) and BNC connectors are commonly used in ham radio.",
      "Keep feed lines as short as practical to minimize signal loss.",
      "Higher frequencies experience more loss in coax - use better cable for UHF!"
    ],
    diagram: "Radio ═══[Coax]═══ Antenna",
    xpReward: 50,
  },
  {
    id: "waves7",
    stationId: "station1",
    title: "SWR and Impedance Matching",
    content: [
      "SWR (Standing Wave Ratio) measures how well your antenna is matched to your transmission line.",
      "An SWR of 1:1 is perfect, 1.5:1 or less is acceptable, above 3:1 can damage your radio.",
      "High SWR means power is reflected back to the transmitter instead of radiating.",
      "Use an antenna tuner or adjust antenna length to improve SWR.",
      "Always check SWR when installing a new antenna - it's critical for proper operation!"
    ],
    diagram: "Low SWR →→→→ (good) | High SWR →←→← (bad)",
    xpReward: 50,
  },
  
  // Circuit Sanctuary
  {
    id: "circuit1",
    stationId: "station2",
    title: "Basic Circuit Components",
    content: [
      "Resistors control the flow of current and are measured in Ohms (Ω).",
      "Capacitors store electrical energy and are measured in Farads (F).",
      "Inductors create magnetic fields and resist changes in current, measured in Henries (H).",
      "Transistors and diodes control the direction and amplification of electrical signals."
    ],
    diagram: "—[R]— Resistor | —||(— Capacitor | —∿— Inductor",
    xpReward: 50,
    circuitKitMission: "Build a simple LED circuit with a resistor using your kit. Calculate the correct resistor value for your LED!"
  },
  {
    id: "circuit2",
    stationId: "station2",
    title: "Ohm's Law",
    content: [
      "Ohm's Law is the fundamental relationship in electronics: V = I × R",
      "V is voltage (measured in Volts), I is current (Amperes), and R is resistance (Ohms).",
      "This formula helps you calculate any value if you know the other two.",
      "Example: If you have 12V and 4Ω resistance, current = 12/4 = 3 Amperes."
    ],
    xpReward: 50,
  },
  {
    id: "circuit3",
    stationId: "station2",
    title: "Power and Energy",
    content: [
      "Power (P) is the rate of energy use, measured in Watts (W).",
      "Power formula: P = V × I (or P = I²R or P = V²/R)",
      "Your radio transmitter's power output determines how far your signal can reach.",
      "Technician license allows up to 200W on most HF bands and 1500W on some VHF/UHF bands."
    ],
    xpReward: 50,
    circuitKitMission: "Measure the power consumption of your LED circuit. Calculate watts using voltage and current!"
  },
  {
    id: "circuit4",
    stationId: "station2",
    title: "Transistors and Active Components",
    content: [
      "Transistors are semiconductor devices that can amplify signals or act as switches.",
      "The three terminals are: Base (control), Collector, and Emitter.",
      "Small current at the base controls larger current between collector and emitter - this is amplification!",
      "Transistors are the building blocks of modern radios, used in transmitters, receivers, and power amplifiers."
    ],
    diagram: "Collector ↓ → [Transistor] ← Base (control) → Emitter ↓",
    xpReward: 50,
  },
  {
    id: "circuit5",
    stationId: "station2",
    title: "How Receivers Work",
    content: [
      "A receiver's job is to select the desired signal and convert it to audio you can hear.",
      "The RF amplifier boosts the weak antenna signal.",
      "The mixer combines the incoming signal with a local oscillator to create an intermediate frequency (IF).",
      "The IF amplifier provides most of the gain and selectivity (filtering).",
      "The detector extracts the audio information, and the audio amplifier drives your speaker.",
      "Superheterodyne receivers are the most common design used in ham radio!"
    ],
    diagram: "Antenna → RF Amp → Mixer → IF Amp → Detector → Audio Amp → Speaker",
    xpReward: 50,
  },
  {
    id: "circuit6",
    stationId: "station2",
    title: "How Transmitters Work",
    content: [
      "Transmitters convert audio into radio waves and amplify them for transmission.",
      "The oscillator generates a stable carrier frequency.",
      "The modulator combines your voice (audio) with the carrier wave.",
      "Power amplifiers boost the signal to transmission power levels.",
      "The antenna system radiates the RF energy into space.",
      "Modern transceivers use the same circuits for both transmit and receive!"
    ],
    diagram: "Microphone → Modulator → Power Amp → Antenna",
    xpReward: 50,
  },
  {
    id: "circuit7",
    stationId: "station2",
    title: "Modulation Types - AM and FM",
    content: [
      "Modulation is the process of adding information (like your voice) to a radio carrier wave.",
      "AM (Amplitude Modulation) varies the signal strength - used on shortwave and aircraft.",
      "FM (Frequency Modulation) varies the frequency - used on VHF/UHF repeaters and FM broadcast radio.",
      "FM has better noise immunity than AM - why it sounds clearer!",
      "Most VHF/UHF ham operations use FM because of its clarity and simplicity."
    ],
    diagram: "AM: ╱╲╱╲ (amplitude varies) | FM: ≈≈≈ (frequency varies)",
    xpReward: 50,
  },
  {
    id: "circuit8",
    stationId: "station2",
    title: "SSB and Digital Modes",
    content: [
      "SSB (Single Sideband) is a form of AM that's more efficient - used on HF bands.",
      "SSB transmits only one sideband (upper or lower), saving power and bandwidth.",
      "CW (Continuous Wave) is Morse code transmission - the most efficient mode!",
      "Digital modes like FT8, PSK31, and RTTY use computers to send text and data.",
      "Each mode has advantages: SSB for voice, CW for weak signals, digital for automated contacts."
    ],
    diagram: "Voice: SSB | Code: CW | Computer: FT8/PSK31",
    xpReward: 50,
  },
  {
    id: "circuit9",
    stationId: "station2",
    title: "Filters and Bandwidth",
    content: [
      "Filters allow desired frequencies to pass while blocking unwanted ones.",
      "Bandwidth is the range of frequencies a signal or filter occupies.",
      "Narrow filters reduce interference but can affect audio quality.",
      "SSB signals need about 2.4 kHz bandwidth, FM needs about 15 kHz.",
      "Your receiver has adjustable IF filters to match the mode you're using.",
      "Good filtering is essential for clear reception in crowded band conditions!"
    ],
    diagram: "Wide Filter: [====] | Narrow Filter: [==]",
    xpReward: 50,
  },

  // Operating Chamber
  {
    id: "operating1",
    stationId: "station3",
    title: "Transceiver Basics",
    content: [
      "A transceiver combines a transmitter and receiver in one unit - most modern radios are transceivers.",
      "Key controls: VFO (Variable Frequency Oscillator) to change frequency, squelch to block weak signals, and volume.",
      "Power output control adjusts transmit power - use only as much as needed for the contact.",
      "Important: Always check you're on the correct frequency and mode before transmitting!"
    ],
    diagram: "Antenna ↔ [Transceiver: TX/RX] ↔ Microphone/Speaker",
    xpReward: 50,
  },
  {
    id: "operating2",
    stationId: "station3",
    title: "Making Contact",
    content: [
      "Listen before transmitting to avoid interfering with ongoing conversations.",
      "To call CQ: 'CQ CQ CQ, this is [your call] calling CQ and standing by'",
      "Always be courteous and follow good operating practices.",
      "Keep transmissions brief and share the frequency with others."
    ],
    xpReward: 50,
  },
  {
    id: "operating3",
    stationId: "station3",
    title: "Repeaters and Nets",
    content: [
      "Repeaters extend the range of VHF/UHF communications by retransmitting signals.",
      "Many repeaters require a tone (CTCSS/PL) to access - check local directories.",
      "Nets are organized on-air meetings at scheduled times for specific purposes.",
      "Always leave gaps between transmissions so others can break in if needed."
    ],
    xpReward: 50,
  },
  {
    id: "operating4",
    stationId: "station3",
    title: "Operating Etiquette",
    content: [
      "Listen before transmitting - don't interrupt ongoing conversations.",
      "Use the minimum power necessary to make contact (good practice and saves battery!).",
      "Identify your station with your call sign every 10 minutes and at the end of contacts.",
      "Be courteous, patient, and help new operators learn the ropes."
    ],
    xpReward: 50,
  },

  // Safety Fortress
  {
    id: "safety1",
    stationId: "station4",
    title: "Electrical Safety First",
    content: [
      "Always disconnect power before working on equipment!",
      "Use insulated tools and wear safety glasses when working with circuits.",
      "Never work on equipment during a thunderstorm - lightning can travel through antennas.",
      "Keep one hand in your pocket when working on high voltage to prevent current across your heart."
    ],
    xpReward: 50,
  },
  {
    id: "safety2",
    stationId: "station4",
    title: "Antenna Safety",
    content: [
      "Keep antennas away from power lines - maintain at least one antenna length distance.",
      "Ground your antenna system to protect against lightning and static buildup.",
      "Be aware of RF exposure limits - maintain safe distances from operating antennas.",
      "Use a dummy load when testing transmitters indoors to avoid excessive RF exposure."
    ],
    xpReward: 50,
  },
  {
    id: "safety3",
    stationId: "station4",
    title: "RF Safety Guidelines",
    content: [
      "The FCC sets Maximum Permissible Exposure (MPE) limits for RF radiation.",
      "Higher power and closer proximity mean higher exposure - maintain safe distances.",
      "Technicians should perform station evaluations when using more than 50W ERP.",
      "Use proper shielding and grounding to minimize RF in the shack."
    ],
    xpReward: 50,
  },

  // Activity Hub
  {
    id: "activities1",
    stationId: "station45",
    title: "Emergency Communications",
    content: [
      "Ham radio operators provide vital emergency communications when other systems fail.",
      "Join ARES (Amateur Radio Emergency Service) or RACES (Radio Amateur Civil Emergency Service) to serve your community.",
      "Practice with local emergency nets and learn proper emergency traffic handling.",
      "Your skills can save lives during disasters - be prepared!"
    ],
    xpReward: 50,
  },
  {
    id: "activities2",
    stationId: "station45",
    title: "Contests and Special Events",
    content: [
      "Radio contests are competitive events where operators make as many contacts as possible.",
      "Field Day (June) is the biggest event - operate from temporary locations to practice emergency readiness.",
      "Special event stations commemorate holidays, anniversaries, and local events.",
      "Contests improve your operating skills and are tons of fun!"
    ],
    xpReward: 50,
  },
  {
    id: "activities3",
    stationId: "station45",
    title: "Digital Modes and Satellites",
    content: [
      "Digital modes like FT8, PSK31, and RTTY let you communicate using your computer.",
      "Amateur satellites (like the ISS!) provide exciting VHF/UHF communication opportunities.",
      "Try APRS (Automatic Packet Reporting System) for position tracking and messaging.",
      "Experiment with SSTV (Slow Scan TV) to send and receive images over radio!"
    ],
    xpReward: 50,
  },

  // Regulation Spire
  {
    id: "regulation1",
    stationId: "station5",
    title: "FCC License Basics",
    content: [
      "There are three license classes: Technician, General, and Amateur Extra.",
      "Technician license gives you access to all VHF/UHF bands and some HF privileges.",
      "You must be able to send and receive Morse code to operate on certain bands... just kidding! Code requirement was eliminated in 2007.",
      "Licenses are good for 10 years and can be renewed without retaking the exam."
    ],
    xpReward: 50,
  },
  {
    id: "regulation2",
    stationId: "station5",
    title: "Frequency Privileges",
    content: [
      "Technician class has full privileges on all amateur bands above 30 MHz.",
      "Limited HF privileges on portions of 80m, 40m, 15m, and 10m bands.",
      "Always check the band plan before operating - some frequencies are designated for specific modes.",
      "Respect international frequency allocations when operating near borders."
    ],
    xpReward: 50,
  },
  {
    id: "regulation3",
    stationId: "station5",
    title: "Operating Rules",
    content: [
      "Amateur radio is a non-commercial service - no business use allowed!",
      "You can assist in emergencies and public service events.",
      "Music, obscenity, and commercial messages are prohibited.",
      "Keep a log of your contacts (optional but recommended) and station equipment."
    ],
    xpReward: 50,
  },

  // Grand Examination Hall
  {
    id: "exam1",
    stationId: "station6",
    title: "About the Technician Exam",
    content: [
      "The exam consists of 35 multiple-choice questions from a pool of about 400.",
      "You need 26 correct answers (74%) to pass.",
      "Questions cover FCC rules, operating practices, electronics theory, and safety.",
      "The exam fee is set by the VE team, typically around $15.",
    ],
    xpReward: 100,
  },
  {
    id: "exam2",
    stationId: "station6",
    title: "Test Taking Strategy",
    content: [
      "Read each question carefully - watch for words like 'NOT', 'EXCEPT', 'MINIMUM', 'MAXIMUM'.",
      "Eliminate obviously wrong answers first.",
      "If unsure, make your best educated guess - no penalty for wrong answers.",
      "Practice with real exam questions to get familiar with the format and content."
    ],
    xpReward: 100,
  },
];
