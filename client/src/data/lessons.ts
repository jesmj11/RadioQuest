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

  // Safety Fortress
  {
    id: "safety1",
    stationId: "station3",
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
    stationId: "station3",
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
    stationId: "station3",
    title: "RF Safety Guidelines",
    content: [
      "The FCC sets Maximum Permissible Exposure (MPE) limits for RF radiation.",
      "Higher power and closer proximity mean higher exposure - maintain safe distances.",
      "Technicians should perform station evaluations when using more than 50W ERP.",
      "Use proper shielding and grounding to minimize RF in the shack."
    ],
    xpReward: 50,
  },

  // Operating Chamber
  {
    id: "operating1",
    stationId: "station4",
    title: "Call Signs and Phonetics",
    content: [
      "Every ham radio operator must have a unique call sign issued by the FCC.",
      "US call signs start with W, K, N, or A followed by a number and letters.",
      "Use phonetic alphabet for clarity: Alpha, Bravo, Charlie, Delta, etc.",
      "Always identify your station every 10 minutes and at the end of a contact."
    ],
    diagram: "Example: KE0ABC = Kilo Echo Zero Alpha Bravo Charlie",
    xpReward: 50,
  },
  {
    id: "operating2",
    stationId: "station4",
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
    stationId: "station4",
    title: "Repeaters and Nets",
    content: [
      "Repeaters extend the range of VHF/UHF communications by retransmitting signals.",
      "Many repeaters require a tone (CTCSS/PL) to access - check local directories.",
      "Nets are organized on-air meetings at scheduled times for specific purposes.",
      "Always leave gaps between transmissions so others can break in if needed."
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
