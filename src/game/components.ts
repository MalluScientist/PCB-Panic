export type ComponentCategory =
  | "power"
  | "input"
  | "output"
  | "passive"
  | "mcu"
  | "driver"
  | "protection"
  | "connector"
  | "layout";

export interface GameComponent {
  id: string;
  name: string;
  category: ComponentCategory;
  description: string;
  cost: number;
  tags: string[];
}

export const componentLibrary: GameComponent[] = [
  { id: "usb-5v", name: "USB 5V Power", category: "power", description: "A friendly five volts, until connected to the wrong pin.", cost: 4, tags: ["power", "5v"] },
  { id: "red-led", name: "Red LED", category: "output", description: "Glows when current flows the correct way.", cost: 2, tags: ["led", "polarity"] },
  { id: "res-220", name: "220 ohm Resistor", category: "passive", description: "Classic LED current limiter.", cost: 1, tags: ["resistor", "current-limit"] },
  { id: "res-1k", name: "1k ohm Resistor", category: "passive", description: "Useful for limiting base current and slowing down drama.", cost: 1, tags: ["resistor", "base"] },
  { id: "ground", name: "Ground Connection", category: "power", description: "The return path where electrons stop improvising.", cost: 0, tags: ["ground", "reference"] },
  { id: "switch", name: "Switch", category: "input", description: "A tiny mechanical yes/no argument.", cost: 2, tags: ["switch"] },
  { id: "random-wire", name: "Random Wire", category: "layout", description: "Found in a drawer. Confidence not included.", cost: 0, tags: ["wire"] },
  { id: "res-0", name: "0 ohm Resistor", category: "passive", description: "A jumper wearing resistor cosplay.", cost: 1, tags: ["jumper"] },
  { id: "direct-5v", name: "Direct 5V Connection", category: "power", description: "Fast, cheap, and frequently regretted.", cost: 0, tags: ["danger", "5v"] },
  { id: "led-reversed", name: "Backwards LED", category: "output", description: "An LED installed with reversed polarity.", cost: 2, tags: ["led", "polarity-wrong"] },
  { id: "mcu-input", name: "MCU Input Pin", category: "mcu", description: "A digital input that needs a definite high or low.", cost: 7, tags: ["mcu", "input"] },
  { id: "push-button", name: "Push Button", category: "input", description: "Sends human intent to silicon.", cost: 2, tags: ["button"] },
  { id: "res-10k", name: "10k ohm Resistor", category: "passive", description: "Perfect pull-up or pull-down resistor for button inputs.", cost: 1, tags: ["pull", "resistor"] },
  { id: "floating-input-wire", name: "Floating Input Wire", category: "input", description: "A wire that answers to static, moonlight, and nearby fingers.", cost: 0, tags: ["floating"] },
  { id: "vcc-3v3", name: "3.3V Reference", category: "power", description: "Logic high for many microcontrollers.", cost: 2, tags: ["3v3", "reference"] },
  { id: "small-cap", name: "Small Capacitor", category: "passive", description: "Can tame bounce or supply noise.", cost: 1, tags: ["capacitor"] },
  { id: "mcu-output", name: "MCU Output Pin", category: "mcu", description: "Good at logic signals, not heavy lifting.", cost: 7, tags: ["mcu", "output"] },
  { id: "relay", name: "Relay", category: "output", description: "A tiny clicky switch for bigger loads.", cost: 8, tags: ["relay", "coil"] },
  { id: "npn", name: "NPN Transistor", category: "driver", description: "Lets the MCU control more current safely.", cost: 2, tags: ["driver", "transistor"] },
  { id: "mosfet", name: "MOSFET", category: "driver", description: "A power switch with excellent startup energy.", cost: 4, tags: ["driver", "mosfet"] },
  { id: "flyback-diode", name: "Flyback Diode", category: "protection", description: "Catches relay coil voltage spikes before they bite.", cost: 1, tags: ["diode", "flyback"] },
  { id: "external-5v", name: "External 5V Supply", category: "power", description: "Dedicated relay power so the MCU stops panicking.", cost: 5, tags: ["power", "relay"] },
  { id: "direct-mcu-relay", name: "Direct MCU-to-Relay Wire", category: "layout", description: "A shortcut to a reset storm.", cost: 0, tags: ["danger", "relay-direct"] },
  { id: "led-indicator", name: "LED Indicator", category: "output", description: "A tiny status light for dramatic effect.", cost: 2, tags: ["led"] },
  { id: "esp32", name: "ESP32 Module", category: "mcu", description: "Wi-Fi brain that prefers 3.3V and respect.", cost: 14, tags: ["esp32", "3v3"] },
  { id: "dht-sensor", name: "DHT Sensor", category: "input", description: "A simple digital temperature and humidity sensor.", cost: 6, tags: ["sensor", "data"] },
  { id: "reg-3v3", name: "3.3V Regulator", category: "power", description: "Turns USB power into ESP32-friendly voltage.", cost: 5, tags: ["regulator", "3v3"] },
  { id: "wire-5v-direct", name: "5V Direct Wire", category: "power", description: "The forbidden noodle for 3.3V pins.", cost: 0, tags: ["danger", "5v"] },
  { id: "cap-100nf", name: "100nF Capacitor", category: "passive", description: "Small decoupling capacitor for high-frequency noise.", cost: 1, tags: ["decoupling", "near-ic"] },
  { id: "cap-10uf", name: "10uF Capacitor", category: "passive", description: "Bulk capacitor that helps during current bursts.", cost: 2, tags: ["bulk", "decoupling"] },
  { id: "cheap-module", name: "Random Cheap Module", category: "input", description: "Possibly a sensor. Possibly decorative.", cost: 1, tags: ["unknown"] },
  { id: "pcb-board", name: "PCB Board", category: "layout", description: "A simplified green board for layout practice.", cost: 10, tags: ["board"] },
  { id: "layout-mcu", name: "MCU Footprint", category: "mcu", description: "Main chip footprint for placement checks.", cost: 8, tags: ["layout", "mcu"] },
  { id: "layout-led", name: "LED Footprint", category: "output", description: "LED placement target.", cost: 2, tags: ["layout", "led"] },
  { id: "layout-resistor", name: "Resistor Footprint", category: "passive", description: "Place close to the LED it protects.", cost: 1, tags: ["layout", "resistor"] },
  { id: "layout-cap-near", name: "Capacitor Near IC", category: "passive", description: "Decoupling placed close enough to matter.", cost: 1, tags: ["layout", "decoupling", "near-ic"] },
  { id: "layout-cap-far", name: "Capacitor Far Away", category: "passive", description: "Emotionally supportive, electrically suspicious.", cost: 1, tags: ["layout", "decoupling", "far"] },
  { id: "edge-connector", name: "Edge-Facing Connector", category: "connector", description: "Connector faces the board edge where cables can reach it.", cost: 3, tags: ["connector", "edge"] },
  { id: "inward-connector", name: "Inward-Facing Connector", category: "connector", description: "Connector faces the enclosure wall. Boldly unusable.", cost: 3, tags: ["connector", "wrong-way"] },
  { id: "power-trace-wide", name: "Wide Power Trace", category: "layout", description: "A power trace with enough copper for current.", cost: 2, tags: ["trace", "power", "wide"] },
  { id: "power-trace-thin", name: "Thin Power Trace", category: "layout", description: "Looks elegant until current arrives.", cost: 1, tags: ["trace", "power", "thin"] },
  { id: "signal-trace", name: "Signal Trace", category: "layout", description: "A polite low-current signal route.", cost: 1, tags: ["trace", "signal"] },
  { id: "ground-trace", name: "Ground Trace", category: "layout", description: "Return path for the board.", cost: 1, tags: ["trace", "ground"] },
  { id: "crossing-traces", name: "Crossing Traces", category: "layout", description: "Two copper routes trying to occupy the same day.", cost: 0, tags: ["trace", "crossing", "danger"] },
];

export const componentsById = new Map(componentLibrary.map((component) => [component.id, component]));

export function getComponent(componentId: string): GameComponent {
  const component = componentsById.get(componentId);
  if (!component) {
    throw new Error(`Unknown component id: ${componentId}`);
  }
  return component;
}
