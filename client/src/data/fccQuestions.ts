export interface FCCQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  subcategory: string;
}

export const fccQuestions: FCCQuestion[] = [
  // Radio Wave Basics
  {
    id: "T3A01",
    question: "What is the relationship between frequency and wavelength in radio waves?",
    options: [
      "Wavelength increases as frequency increases",
      "Wavelength decreases as frequency increases",
      "Wavelength and frequency are not related",
      "Wavelength equals frequency"
    ],
    correctAnswer: 1,
    category: "waves",
    subcategory: "frequency"
  },
  {
    id: "T3A02",
    question: "What is the approximate velocity of a radio wave in free space?",
    options: [
      "150,000 kilometers per second",
      "300,000 kilometers per second",
      "300,000,000 meters per second",
      "150,000,000 meters per second"
    ],
    correctAnswer: 2,
    category: "waves",
    subcategory: "propagation"
  },
  {
    id: "T3B01",
    question: "What is the name for the distance a radio wave travels during one complete cycle?",
    options: [
      "Wave speed",
      "Wavelength",
      "Wave spread",
      "Wave propagation"
    ],
    correctAnswer: 1,
    category: "waves",
    subcategory: "wavelength"
  },

  // Circuits and Electronics
  {
    id: "T5A01",
    question: "What is the unit of electrical current?",
    options: [
      "Volt",
      "Watt",
      "Ampere",
      "Ohm"
    ],
    correctAnswer: 2,
    category: "circuits",
    subcategory: "basics"
  },
  {
    id: "T5B01",
    question: "What is the formula used to calculate electrical power?",
    options: [
      "Power (P) equals voltage (E) multiplied by current (I)",
      "Power (P) equals voltage (E) divided by current (I)",
      "Power (P) equals voltage (E) minus current (I)",
      "Power (P) equals voltage (E) plus current (I)"
    ],
    correctAnswer: 0,
    category: "circuits",
    subcategory: "power"
  },
  {
    id: "T5C01",
    question: "What is the unit of resistance?",
    options: [
      "Volt",
      "Ampere",
      "Coulomb",
      "Ohm"
    ],
    correctAnswer: 3,
    category: "circuits",
    subcategory: "resistance"
  },

  // Safety
  {
    id: "T0A01",
    question: "Which of the following is a safety hazard of a 12-volt storage battery?",
    options: [
      "Touching both terminals with bare hands can cause electrical shock",
      "Shorting the terminals can cause burns, fire, or an explosion",
      "RF emissions from the battery",
      "All these choices are correct"
    ],
    correctAnswer: 1,
    category: "safety",
    subcategory: "electrical"
  },
  {
    id: "T0A02",
    question: "What health hazard is presented by electrical current?",
    options: [
      "It may cause injury by heating tissue",
      "It may disrupt the electrical functions of cells",
      "It may cause involuntary muscle contractions",
      "All these choices are correct"
    ],
    correctAnswer: 3,
    category: "safety",
    subcategory: "electrical"
  },
  {
    id: "T0B01",
    question: "When should members of a tower work team wear a hard hat and safety glasses?",
    options: [
      "At all times when any work is being done on the tower",
      "Only when the tower exceeds 30 feet in height",
      "Only when mechanical work is being done",
      "Only when the work is being done on a windy day"
    ],
    correctAnswer: 0,
    category: "safety",
    subcategory: "antenna"
  },

  // Operating Procedures
  {
    id: "T2A01",
    question: "What is the standard phonetic alphabet word for the letter 'A'?",
    options: [
      "Able",
      "Alpha",
      "Apple",
      "Adam"
    ],
    correctAnswer: 1,
    category: "operating",
    subcategory: "phonetics"
  },
  {
    id: "T2B01",
    question: "What is the term used to describe an amateur station that is transmitting and receiving during a contact?",
    options: [
      "Transceiver",
      "In contact",
      "In session",
      "Established"
    ],
    correctAnswer: 1,
    category: "operating",
    subcategory: "procedures"
  },
  {
    id: "T2C01",
    question: "When do the FCC rules NOT apply to the operation of an amateur station?",
    options: [
      "When operating a RACES station",
      "When operating under reciprocal operating authority",
      "When operating under alien jurisdiction",
      "Never, FCC rules always apply"
    ],
    correctAnswer: 3,
    category: "operating",
    subcategory: "rules"
  },

  // FCC Regulations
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
    category: "regulations",
    subcategory: "basics"
  },
  {
    id: "T1B01",
    question: "What is the ITU?",
    options: [
      "An agency of the United States Department of Telecommunications Management",
      "A United Nations agency for information and communication technology issues",
      "An independent frequency coordination agency",
      "A guild of amateur radio operators"
    ],
    correctAnswer: 1,
    category: "regulations",
    subcategory: "international"
  },
  {
    id: "T1C01",
    question: "For which license classes are new licenses currently available from the FCC?",
    options: [
      "Novice, Technician, General, Amateur Extra",
      "Technician, Technician Plus, General, Amateur Extra",
      "Novice, Technician Plus, General, Advanced",
      "Technician, General, Amateur Extra"
    ],
    correctAnswer: 3,
    category: "regulations",
    subcategory: "licensing"
  },
  {
    id: "T1D01",
    question: "What is the current FCC fee for a new amateur radio license grant?",
    options: [
      "There is no fee",
      "$15",
      "$25",
      "$35"
    ],
    correctAnswer: 3,
    category: "regulations",
    subcategory: "licensing"
  },
  {
    id: "T1E01",
    question: "When may an amateur station transmit without identifying?",
    options: [
      "When the transmissions are of a brief nature",
      "When the transmissions are unmodulated",
      "When the transmissions are for test purposes only",
      "When transmitting signals to control a model craft"
    ],
    correctAnswer: 3,
    category: "regulations",
    subcategory: "identification"
  },
];
