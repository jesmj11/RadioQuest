export interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct answer (0-3)
  category: string;
  subelement: string;
}

export const examQuestions: ExamQuestion[] = [
  // T1 - FCC Rules
  {
    id: "T1A01",
    question: "Which of the following is part of the Basis and Purpose of the Amateur Radio Service?",
    options: [
      "Providing personal radio communications for as many citizens as possible",
      "Providing communications for international non-profit organizations",
      "Advancing skills in the technical and communication phases of the radio art",
      "All these choices are correct"
    ],
    correctAnswer: 2,
    category: "FCC Rules",
    subelement: "T1A"
  },
  {
    id: "T1B01",
    question: "What is the ITU?",
    options: [
      "An agency of the United States Department of Telecommunications Management",
      "A United Nations agency for information and communication technology issues",
      "An independent frequency coordination agency",
      "A variable resistor"
    ],
    correctAnswer: 1,
    category: "FCC Rules",
    subelement: "T1B"
  },
  {
    id: "T1C01",
    question: "Which type of call sign has a single letter in both the prefix and suffix?",
    options: [
      "Vanity",
      "Sequential",
      "Special event",
      "In memoriam"
    ],
    correctAnswer: 2,
    category: "FCC Rules",
    subelement: "T1C"
  },
  {
    id: "T1D01",
    question: "What is the purpose of the FCC Part 97 rules?",
    options: [
      "They define the hobby of amateur radio",
      "They regulate the amateur radio service",
      "They set the standards for amateur radio equipment",
      "They designate amateur radio frequency bands"
    ],
    correctAnswer: 1,
    category: "FCC Rules",
    subelement: "T1D"
  },
  {
    id: "T1E01",
    question: "When may an amateur station transmit without identifying on the air?",
    options: [
      "When the transmissions are of a brief nature",
      "When the transmissions are unmodulated",
      "When the transmitted power level is below 1 watt",
      "Never"
    ],
    correctAnswer: 3,
    category: "FCC Rules",
    subelement: "T1E"
  },

  // T2 - Operating Procedures
  {
    id: "T2A01",
    question: "What is a common repeater frequency offset in the 2 meter band?",
    options: [
      "Plus or minus 5 MHz",
      "Plus or minus 600 kHz",
      "Plus or minus 500 kHz",
      "Plus or minus 1 MHz"
    ],
    correctAnswer: 1,
    category: "Operating Procedures",
    subelement: "T2A"
  },
  {
    id: "T2B01",
    question: "What is the most common use of the 'reverse split' function of a VHF/UHF transceiver?",
    options: [
      "To reduce power output",
      "To increase power output",
      "To listen on a repeater's input frequency",
      "To listen on a repeater's output frequency"
    ],
    correctAnswer: 2,
    category: "Operating Procedures",
    subelement: "T2B"
  },
  {
    id: "T2C01",
    question: "When do the FCC rules NOT apply to the operation of an amateur station?",
    options: [
      "When operating a RACES station",
      "When operating under reciprocal operating authority",
      "When operating under special event authorization",
      "FCC rules always apply"
    ],
    correctAnswer: 3,
    category: "Operating Procedures",
    subelement: "T2C"
  },

  // T3 - Radio Wave Characteristics
  {
    id: "T3A01",
    question: "What should you do if another operator reports that your station's 2 meter signals were strong just a moment ago, but now they are weak or distorted?",
    options: [
      "Change the batteries in your radio to a different type",
      "Turn on the CTCSS tone",
      "Ask the other operator to adjust their squelch control",
      "Try moving a few feet or changing the direction of your antenna if possible"
    ],
    correctAnswer: 3,
    category: "Radio Wave Characteristics",
    subelement: "T3A"
  },
  {
    id: "T3B01",
    question: "What is propagation?",
    options: [
      "The art of sending messages long distances",
      "The speed at which radio signals travel",
      "The way radio signals travel",
      "The process of making a frequency stable"
    ],
    correctAnswer: 2,
    category: "Radio Wave Characteristics",
    subelement: "T3B"
  },
  {
    id: "T3C01",
    question: "Why are UHF signals often more effective from inside buildings than VHF signals?",
    options: [
      "VHF signals lose power faster over distance",
      "The shorter wavelength allows them to more easily penetrate the structure of buildings",
      "This is incorrect; VHF works better than UHF inside buildings",
      "UHF antennas are more efficient than VHF antennas"
    ],
    correctAnswer: 1,
    category: "Radio Wave Characteristics",
    subelement: "T3C"
  },

  // T4 - Amateur Radio Practices
  {
    id: "T4A01",
    question: "Which of the following is true concerning the microphone connectors on amateur transceivers?",
    options: [
      "All transceivers use the same microphone connector type",
      "Some connectors include push-to-talk and voltages for powering the microphone",
      "All transceivers using the same connector type are wired identically",
      "Un-keyed connectors allow any microphone to be connected"
    ],
    correctAnswer: 1,
    category: "Amateur Radio Practices",
    subelement: "T4A"
  },
  {
    id: "T4B01",
    question: "What may happen if a transmitter is operated with the microphone gain set too high?",
    options: [
      "The output power might be too high",
      "The output signal might become distorted",
      "The frequency might vary",
      "The SWR might increase"
    ],
    correctAnswer: 1,
    category: "Amateur Radio Practices",
    subelement: "T4B"
  },

  // T5 - Electrical Principles
  {
    id: "T5A01",
    question: "Electrical current is measured in which of the following units?",
    options: [
      "Volts",
      "Watts",
      "Ohms",
      "Amperes"
    ],
    correctAnswer: 3,
    category: "Electrical Principles",
    subelement: "T5A"
  },
  {
    id: "T5B01",
    question: "What is the formula used to calculate electrical power in a DC circuit?",
    options: [
      "Power (P) equals voltage (E) multiplied by current (I)",
      "Power (P) equals voltage (E) divided by current (I)",
      "Power (P) equals voltage (E) minus current (I)",
      "Power (P) equals voltage (E) plus current (I)"
    ],
    correctAnswer: 0,
    category: "Electrical Principles",
    subelement: "T5B"
  },
  {
    id: "T5C01",
    question: "What is the ability to store energy in an electric field called?",
    options: [
      "Inductance",
      "Resistance",
      "Tolerance",
      "Capacitance"
    ],
    correctAnswer: 3,
    category: "Electrical Principles",
    subelement: "T5C"
  },
  {
    id: "T5D01",
    question: "What formula is used to calculate current in a circuit?",
    options: [
      "Current (I) equals voltage (E) multiplied by resistance (R)",
      "Current (I) equals voltage (E) divided by resistance (R)",
      "Current (I) equals voltage (E) added to resistance (R)",
      "Current (I) equals voltage (E) minus resistance (R)"
    ],
    correctAnswer: 1,
    category: "Electrical Principles",
    subelement: "T5D"
  },

  // T6 - Electrical Components
  {
    id: "T6A01",
    question: "What electrical component opposes the flow of current in a DC circuit?",
    options: [
      "Inductor",
      "Resistor",
      "Voltmeter",
      "Transformer"
    ],
    correctAnswer: 1,
    category: "Electrical Components",
    subelement: "T6A"
  },
  {
    id: "T6B01",
    question: "What class of transistor amplifier provides the highest efficiency?",
    options: [
      "Class A",
      "Class B",
      "Class C",
      "Class D"
    ],
    correctAnswer: 2,
    category: "Electrical Components",
    subelement: "T6B"
  },
  {
    id: "T6C01",
    question: "What is the name for standardized representations of components in an electrical wiring diagram?",
    options: [
      "Electrical depictions",
      "Grey sketch",
      "Schematic symbols",
      "Component callouts"
    ],
    correctAnswer: 2,
    category: "Electrical Components",
    subelement: "T6C"
  },
  {
    id: "T6D01",
    question: "Which of the following devices or circuits changes an alternating current into a varying direct current signal?",
    options: [
      "Transformer",
      "Rectifier",
      "Amplifier",
      "Reflector"
    ],
    correctAnswer: 1,
    category: "Electrical Components",
    subelement: "T6D"
  },

  // T7 - Station Equipment
  {
    id: "T7A01",
    question: "Which term describes the ability of a receiver to detect the presence of a signal?",
    options: [
      "Linearity",
      "Sensitivity",
      "Selectivity",
      "Total Harmonic Distortion"
    ],
    correctAnswer: 1,
    category: "Station Equipment",
    subelement: "T7A"
  },
  {
    id: "T7B01",
    question: "What can you do if you are told your FM handheld or mobile transceiver is over-deviating?",
    options: [
      "Talk louder into the microphone",
      "Let the transceiver cool off",
      "Change to a higher power level",
      "Talk farther away from the microphone"
    ],
    correctAnswer: 3,
    category: "Station Equipment",
    subelement: "T7B"
  },
  {
    id: "T7C01",
    question: "What is the primary purpose of a dummy load?",
    options: [
      "To prevent the radiation of signals when making tests",
      "To prevent over-modulation of a transmitter",
      "To improve the radiation from a transmitter",
      "To improve the signal-to-noise ratio of a receiver"
    ],
    correctAnswer: 0,
    category: "Station Equipment",
    subelement: "T7C"
  },

  // T8 - Modulation Modes
  {
    id: "T8A01",
    question: "Which of the following is a form of amplitude modulation?",
    options: [
      "Spread spectrum",
      "Packet radio",
      "Single sideband",
      "Phase shift keying"
    ],
    correctAnswer: 2,
    category: "Modulation Modes",
    subelement: "T8A"
  },
  {
    id: "T8B01",
    question: "Who may be the control operator of a station communicating through an amateur satellite or space station?",
    options: [
      "Only an Amateur Extra Class operator",
      "A General Class licensee or higher licensee who has a satellite operator certification",
      "Only an Amateur Extra Class operator who is also an AMSAT member",
      "Any amateur whose license privileges allow them to transmit on the satellite uplink frequency"
    ],
    correctAnswer: 3,
    category: "Modulation Modes",
    subelement: "T8B"
  },
  {
    id: "T8C01",
    question: "Which of the following methods is used to locate sources of noise interference or jamming?",
    options: [
      "Echolocation",
      "Doppler radar",
      "Radio direction finding",
      "Phase locking"
    ],
    correctAnswer: 2,
    category: "Modulation Modes",
    subelement: "T8C"
  },
  {
    id: "T8D01",
    question: "What is the meaning of the term 'mode' as used in radio communications?",
    options: [
      "The type of modulation used for transmissions",
      "The duration of a transmission",
      "The direction of polarization of a radio wave",
      "The frequency range in use"
    ],
    correctAnswer: 0,
    category: "Modulation Modes",
    subelement: "T8D"
  },

  // T9 - Antennas and Feed Lines
  {
    id: "T9A01",
    question: "What is a beam antenna?",
    options: [
      "An antenna built from aluminum I-beams",
      "An omnidirectional antenna invented by Clarence Beam",
      "An antenna that concentrates signals in one direction",
      "An antenna that reverses the phase of received signals"
    ],
    correctAnswer: 2,
    category: "Antennas",
    subelement: "T9A"
  },
  {
    id: "T9B01",
    question: "Why is it important to have a low SWR in an antenna system that uses coaxial cable feedline?",
    options: [
      "To reduce television interference",
      "To reduce signal loss",
      "To prolong antenna life",
      "All these choices are correct"
    ],
    correctAnswer: 1,
    category: "Antennas",
    subelement: "T9B"
  },

  // T0 - Safety
  {
    id: "T0A01",
    question: "Which is a commonly accepted value for the lowest voltage that can cause a dangerous electric shock?",
    options: [
      "12 volts",
      "30 volts",
      "120 volts",
      "300 volts"
    ],
    correctAnswer: 1,
    category: "Safety",
    subelement: "T0A"
  },
  {
    id: "T0B01",
    question: "When should members of a tower work team wear a hard hat and safety glasses?",
    options: [
      "At all times when any work is being done on the tower",
      "Only when the tower exceeds 30 feet in height",
      "Only when installing antennas on the tower",
      "Only when working on the base of the tower"
    ],
    correctAnswer: 0,
    category: "Safety",
    subelement: "T0B"
  },
  {
    id: "T0C01",
    question: "What type of radiation are VHF and UHF radio signals?",
    options: [
      "Gamma radiation",
      "Ionizing radiation",
      "Alpha radiation",
      "Non-ionizing radiation"
    ],
    correctAnswer: 3,
    category: "Safety",
    subelement: "T0C"
  },

  // Additional questions for variety
  {
    id: "T1F01",
    question: "What is the maximum transmitter power an amateur station may use on 10.140 MHz?",
    options: [
      "200 watts PEP output",
      "1000 watts PEP output",
      "1500 watts PEP output",
      "2000 watts PEP output"
    ],
    correctAnswer: 0,
    category: "FCC Rules",
    subelement: "T1F"
  },
  {
    id: "T2A02",
    question: "What is the national calling frequency for FM simplex operations in the 2 meter band?",
    options: [
      "146.520 MHz",
      "145.000 MHz",
      "432.100 MHz",
      "446.000 MHz"
    ],
    correctAnswer: 0,
    category: "Operating Procedures",
    subelement: "T2A"
  },
  {
    id: "T3A02",
    question: "What term is commonly used to describe the rapid fluttering sound sometimes heard from mobile stations that are moving while transmitting?",
    options: [
      "Flip-flopping",
      "Picket fencing",
      "Frequency shifting",
      "Pulsing"
    ],
    correctAnswer: 1,
    category: "Radio Wave Characteristics",
    subelement: "T3A"
  },
  {
    id: "T4A02",
    question: "How might a computer be used as part of an amateur radio station?",
    options: [
      "For logging contacts and contact information",
      "For sending and/or receiving CW",
      "For generating and decoding digital modes",
      "All these choices are correct"
    ],
    correctAnswer: 3,
    category: "Amateur Radio Practices",
    subelement: "T4A"
  },
  {
    id: "T5A02",
    question: "Electrical power is measured in which of the following units?",
    options: [
      "Volts",
      "Watts",
      "Ohms",
      "Amperes"
    ],
    correctAnswer: 1,
    category: "Electrical Principles",
    subelement: "T5A"
  },
  {
    id: "T6A02",
    question: "What type of component is often used as an adjustable volume control?",
    options: [
      "Fixed resistor",
      "Power resistor",
      "Potentiometer",
      "Transformer"
    ],
    correctAnswer: 2,
    category: "Electrical Components",
    subelement: "T6A"
  },
  {
    id: "T7A02",
    question: "What is a transceiver?",
    options: [
      "A device that combines a receiver and transmitter",
      "A device for matching feed line impedance to an antenna",
      "A device for automatically sending and decoding Morse code",
      "A device for converting received signals to audio"
    ],
    correctAnswer: 0,
    category: "Station Equipment",
    subelement: "T7A"
  },
  {
    id: "T8A02",
    question: "What type of modulation is most commonly used for VHF packet radio transmissions?",
    options: [
      "FM",
      "SSB",
      "AM",
      "PSK"
    ],
    correctAnswer: 0,
    category: "Modulation Modes",
    subelement: "T8A"
  },
  {
    id: "T9A02",
    question: "Which of the following describes a simple dipole oriented parallel to Earth's surface?",
    options: [
      "A ground wave antenna",
      "A horizontally polarized antenna",
      "A traveling wave antenna",
      "A vertically polarized antenna"
    ],
    correctAnswer: 1,
    category: "Antennas",
    subelement: "T9A"
  },
  {
    id: "T0A02",
    question: "How does current flowing through the body cause a health hazard?",
    options: [
      "By heating tissue",
      "It disrupts the electrical functions of cells",
      "It causes involuntary muscle contractions",
      "All these choices are correct"
    ],
    correctAnswer: 3,
    category: "Safety",
    subelement: "T0A"
  }
];

// Helper function to get random questions for an exam
export function generateExam(count: number = 35): ExamQuestion[] {
  const shuffled = [...examQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Helper function to calculate score
export function calculateScore(answers: Record<string, number>, questions: ExamQuestion[]): {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
} {
  let correct = 0;
  questions.forEach(question => {
    if (answers[question.id] === question.correctAnswer) {
      correct++;
    }
  });
  
  const percentage = Math.round((correct / questions.length) * 100);
  return {
    score: correct,
    total: questions.length,
    percentage,
    passed: percentage >= 74 // 74% is passing for FCC Technician exam
  };
}
