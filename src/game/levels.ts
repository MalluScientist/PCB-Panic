export interface GameLevel {
  id: string;
  title: string;
  clientName: string;
  clientRequirement: string;
  budget: number;
  boardSizeLimit: string;
  learningObjective: string;
  availableComponentIds: string[];
  requiredComponentIds: string[];
  hints: string[];
  successMessage: string;
  learningSummary: string;
}

export const levels: GameLevel[] = [
  {
    id: "blink-led",
    title: "Blink LED Disaster",
    clientName: "Mr. Feature Creep",
    clientRequirement: "I need a simple LED indicator. It should glow beautifully and not explode during demo.",
    budget: 8,
    boardSizeLimit: "Tiny demo badge",
    learningObjective: "Build a complete LED circuit with polarity, current limiting, and ground.",
    availableComponentIds: ["usb-5v", "red-led", "led-reversed", "res-220", "res-1k", "ground", "switch", "random-wire", "res-0", "direct-5v"],
    requiredComponentIds: ["usb-5v", "red-led", "res-220", "ground"],
    hints: [
      "An LED needs current limiting. Silicon drama starts when current is unlimited.",
      "Current needs a complete loop from power through the LED and resistor back to ground.",
      "LED polarity matters: current flows from anode to cathode.",
    ],
    successMessage: "The LED glows. The client thinks this is AI.",
    learningSummary: "LEDs do not naturally limit their own current. A resistor protects the LED, polarity decides whether it conducts, and ground completes the return path.",
  },
  {
    id: "button-bounce",
    title: "Button Bounce Confusion",
    clientName: "Startup Founder",
    clientRequirement: "Add one button. When I press it, it should work. When I do not press it, it should not randomly work.",
    budget: 13,
    boardSizeLimit: "One corner of a prototype board",
    learningObjective: "Use a pull-up or pull-down resistor so the input has a stable default state.",
    availableComponentIds: ["mcu-input", "push-button", "res-10k", "floating-input-wire", "ground", "vcc-3v3", "small-cap"],
    requiredComponentIds: ["mcu-input", "push-button", "res-10k", "ground"],
    hints: [
      "A button input needs a definite default high or low.",
      "A 10k resistor can act as a pull-up or pull-down.",
      "The MCU input needs a reference such as ground or 3.3V.",
    ],
    successMessage: "Stable button input achieved. Ghosts removed.",
    learningSummary: "Floating digital inputs can randomly read high or low. Pull-up and pull-down resistors tie the pin to a known state until the button deliberately changes it.",
  },
  {
    id: "relay-revenge",
    title: "Relay Revenge",
    clientName: "Home Automation Uncle",
    clientRequirement: "I want to control a fan using a microcontroller. Also it should not reset every time the relay clicks.",
    budget: 29,
    boardSizeLimit: "DIN-rail-ish rectangle",
    learningObjective: "Drive a relay coil with a transistor or MOSFET and protect the MCU from flyback.",
    availableComponentIds: ["mcu-output", "relay", "npn", "mosfet", "flyback-diode", "res-1k", "external-5v", "ground", "direct-mcu-relay", "led-indicator"],
    requiredComponentIds: ["mcu-output", "relay", "flyback-diode", "external-5v", "ground"],
    hints: [
      "A relay coil usually needs more current than an MCU pin can provide.",
      "A transistor or MOSFET acts as the relay driver.",
      "Relay coils kick back voltage spikes. A flyback diode catches them.",
    ],
    successMessage: "Relay controlled safely. Home automation uncle approves.",
    learningSummary: "Relay coils are inductors, so they can create voltage spikes when switched off. A driver transistor handles coil current, a flyback diode clamps the spike, and common ground lets control signals make sense.",
  },
  {
    id: "esp32-sensor",
    title: "ESP32 Sensor Panic",
    clientName: "IoT Product Manager",
    clientRequirement: "Make an ESP32 sensor board. It should connect to a sensor and not randomly reboot during investor demo.",
    budget: 31,
    boardSizeLimit: "Pocket sensor node",
    learningObjective: "Power the ESP32 safely and stabilize sensor data and supply rails.",
    availableComponentIds: ["esp32", "dht-sensor", "reg-3v3", "wire-5v-direct", "res-10k", "cap-100nf", "cap-10uf", "ground", "usb-5v", "cheap-module"],
    requiredComponentIds: ["esp32", "dht-sensor", "reg-3v3", "res-10k", "cap-100nf", "ground", "usb-5v"],
    hints: [
      "The ESP32 is a 3.3V device. USB 5V needs regulation first.",
      "Many sensor data lines need a pull-up resistor.",
      "Put decoupling near the ESP32 so current spikes do not cause resets.",
    ],
    successMessage: "Stable IoT board achieved. Product manager immediately asks for AI.",
    learningSummary: "ESP32 boards need regulated 3.3V power, a shared ground, local decoupling capacitors, and stable sensor data lines. Small power details prevent big demo failures.",
  },
  {
    id: "layout-check",
    title: "Mini PCB Layout Check",
    clientName: "PCB Manufacturer",
    clientRequirement: "Your schematic may work, but can it survive basic PCB layout rules?",
    budget: 30,
    boardSizeLimit: "50 mm x 35 mm two-layer board",
    learningObjective: "Pass basic layout checks for placement, trace width, connector orientation, and routing.",
    availableComponentIds: ["pcb-board", "layout-mcu", "layout-led", "layout-resistor", "layout-cap-near", "layout-cap-far", "edge-connector", "inward-connector", "power-trace-wide", "power-trace-thin", "signal-trace", "ground-trace", "crossing-traces"],
    requiredComponentIds: ["pcb-board", "layout-mcu", "layout-led", "layout-resistor", "layout-cap-near", "edge-connector", "power-trace-wide", "signal-trace", "ground-trace"],
    hints: [
      "Decoupling capacitors should sit close to the IC power pins.",
      "Power traces need more copper than signal traces.",
      "Connectors should face a reachable board edge, not the inside of an enclosure.",
    ],
    successMessage: "DRC passed. Manufacturer is suspicious but impressed.",
    learningSummary: "PCB layout turns a correct schematic into a manufacturable board. Keep related parts close, give power traces enough width, orient connectors for real cables, and avoid trace collisions.",
  },
];

export function getLevel(levelId: string): GameLevel {
  const level = levels.find((candidate) => candidate.id === levelId);
  if (!level) {
    throw new Error(`Unknown level id: ${levelId}`);
  }
  return level;
}
