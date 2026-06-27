import { getComponent } from "./components";
import { GameLevel } from "./levels";
import { calculateScore } from "./scoring";

export type ResultSeverity = "success" | "warning" | "failure";

export interface TestResult {
  passed: boolean;
  severity: ResultSeverity;
  title: string;
  funnyMessage: string;
  technicalExplanation: string;
  whatWentWrong?: string;
  howToFix?: string;
  missingComponents?: string[];
  score: number;
  smokeIncrease: number;
  clientHappinessChange: number;
}

interface RuleContext {
  level: GameLevel;
  selectedIds: string[];
  cost: number;
  attempts: number;
  smokeLevel: number;
  clientHappiness: number;
}

function has(ctx: RuleContext, componentId: string): boolean {
  return ctx.selectedIds.includes(componentId);
}

function hasAny(ctx: RuleContext, componentIds: string[]): boolean {
  return componentIds.some((componentId) => has(ctx, componentId));
}

function failure(ctx: RuleContext, details: Omit<TestResult, "passed" | "severity" | "score">): TestResult {
  return {
    ...details,
    passed: false,
    severity: "failure",
    score: calculateScore({
      passed: false,
      cost: ctx.cost,
      budget: ctx.level.budget,
      attempts: ctx.attempts,
      smokeLevel: ctx.smokeLevel + details.smokeIncrease,
      clientHappiness: ctx.clientHappiness + details.clientHappinessChange,
    }),
  };
}

function success(ctx: RuleContext): TestResult {
  const overBudget = ctx.cost > ctx.level.budget;
  return {
    passed: true,
    severity: overBudget ? "warning" : "success",
    title: overBudget ? "Works, But Accounting Is Hovering" : "Test Passed",
    funnyMessage: overBudget ? "Budget exceeded. Boss has started removing capacitors." : ctx.level.successMessage,
    technicalExplanation: overBudget
      ? "The circuit behavior is correct, but its component cost is above the target budget."
      : "All required electrical and layout checks for this level are satisfied.",
    whatWentWrong: overBudget ? "The design includes more cost than the client approved." : undefined,
    howToFix: overBudget ? "Try removing optional parts while keeping the required safety and reliability components." : "Save the lesson and move to the next design crisis.",
    score: calculateScore({
      passed: true,
      cost: ctx.cost,
      budget: ctx.level.budget,
      attempts: ctx.attempts,
      smokeLevel: ctx.smokeLevel,
      clientHappiness: ctx.clientHappiness,
    }),
    smokeIncrease: 0,
    clientHappinessChange: overBudget ? -6 : 6,
  };
}

function missingRequired(ctx: RuleContext): TestResult | null {
  const missingComponents = ctx.level.requiredComponentIds.filter((componentId) => !has(ctx, componentId));
  if (missingComponents.length === 0) {
    return null;
  }

  return failure(ctx, {
    title: "Missing Required Parts",
    funnyMessage: "The schematic has a dramatic hole where useful engineering should be.",
    technicalExplanation: "This design is missing one or more parts needed for the level objective.",
    whatWentWrong: `Missing: ${missingComponents.map((componentId) => getComponent(componentId).name).join(", ")}.`,
    howToFix: "Add the missing required parts from the component library, then run the test again.",
    missingComponents,
    smokeIncrease: 10,
    clientHappinessChange: -10,
  });
}

function validateBlinkLed(ctx: RuleContext): TestResult | null {
  if (has(ctx, "led-reversed")) {
    return failure(ctx, {
      title: "Polarity Problem",
      funnyMessage: "The LED is installed backwards. It is silently judging you.",
      technicalExplanation: "LEDs conduct mainly in one direction. Reversed polarity prevents the LED from lighting in this circuit.",
      whatWentWrong: "A backwards LED was selected instead of the correctly oriented LED.",
      howToFix: "Use the Red LED component and make sure its anode goes toward the positive side through a resistor.",
      smokeIncrease: 8,
      clientHappinessChange: -8,
    });
  }

  if (hasAny(ctx, ["red-led", "led-reversed"]) && !hasAny(ctx, ["res-220", "res-1k"])) {
    return failure(ctx, {
      title: "Current Limit Missing",
      funnyMessage: "No resistor? Bold strategy. The LED has chosen violence.",
      technicalExplanation: "An LED without a current-limiting resistor can draw excessive current and fail.",
      whatWentWrong: "The LED is connected without a resistor in series.",
      howToFix: "Add a 220 ohm resistor for a typical 5V indicator LED circuit.",
      smokeIncrease: 24,
      clientHappinessChange: -18,
    });
  }

  if (!has(ctx, "ground")) {
    return failure(ctx, {
      title: "No Return Path",
      funnyMessage: "Your circuit has no return path. Electricity is confused.",
      technicalExplanation: "A circuit needs a complete loop from supply through the load and back to the reference point.",
      whatWentWrong: "Ground was not included.",
      howToFix: "Add a ground connection shared by the power source and LED circuit.",
      smokeIncrease: 12,
      clientHappinessChange: -12,
    });
  }

  return null;
}

function validateButton(ctx: RuleContext): TestResult | null {
  if (has(ctx, "push-button") && !has(ctx, "res-10k")) {
    return failure(ctx, {
      title: "Floating Input",
      funnyMessage: "Floating input detected. Your button is now controlled by ghosts.",
      technicalExplanation: "A digital input without a pull-up or pull-down resistor may randomly read high or low.",
      whatWentWrong: "The button input has no stable default state.",
      howToFix: "Add a 10k ohm resistor as a pull-up to 3.3V or pull-down to ground.",
      smokeIncrease: 9,
      clientHappinessChange: -14,
    });
  }

  if (!hasAny(ctx, ["ground", "vcc-3v3"])) {
    return failure(ctx, {
      title: "No Reference Voltage",
      funnyMessage: "The MCU pin has no idea what reality is.",
      technicalExplanation: "The input needs a known voltage reference so high and low states are meaningful.",
      whatWentWrong: "No ground or 3.3V reference was selected.",
      howToFix: "Add ground for a pull-down design or 3.3V for a pull-up design.",
      smokeIncrease: 8,
      clientHappinessChange: -10,
    });
  }

  return null;
}

function validateRelay(ctx: RuleContext): TestResult | null {
  if (has(ctx, "direct-mcu-relay")) {
    return failure(ctx, {
      title: "MCU Pin Overload",
      funnyMessage: "The MCU pin tried to lift a relay. It skipped leg day.",
      technicalExplanation: "Most MCU pins cannot provide enough current for a relay coil and can be damaged by the load.",
      whatWentWrong: "The relay was connected directly to the MCU pin.",
      howToFix: "Use an NPN transistor or MOSFET driver with a base or gate resistor where needed.",
      smokeIncrease: 26,
      clientHappinessChange: -18,
    });
  }

  if (!hasAny(ctx, ["npn", "mosfet"])) {
    return failure(ctx, {
      title: "Driver Missing",
      funnyMessage: "The relay is waiting for a driver. The MCU is pretending not to see it.",
      technicalExplanation: "A transistor or MOSFET lets a small MCU signal switch the higher relay coil current.",
      whatWentWrong: "No relay driver was included.",
      howToFix: "Add an NPN transistor or MOSFET between the MCU output and relay coil.",
      smokeIncrease: 16,
      clientHappinessChange: -14,
    });
  }

  if (!has(ctx, "flyback-diode")) {
    return failure(ctx, {
      title: "Flyback Spike",
      funnyMessage: "The relay kicked back. Your microcontroller took it personally.",
      technicalExplanation: "Relay coils generate voltage spikes when switched off. A flyback diode gives that energy a safe path.",
      whatWentWrong: "No flyback diode was placed across the relay coil.",
      howToFix: "Add a flyback diode across the relay coil in reverse bias during normal operation.",
      smokeIncrease: 22,
      clientHappinessChange: -16,
    });
  }

  if (!has(ctx, "ground")) {
    return failure(ctx, {
      title: "No Common Ground",
      funnyMessage: "No common ground. The relay and MCU are in different universes.",
      technicalExplanation: "The MCU output and driver need a shared reference for the control signal to work reliably.",
      whatWentWrong: "Ground reference is missing.",
      howToFix: "Add a ground connection shared by the MCU side and relay driver side.",
      smokeIncrease: 15,
      clientHappinessChange: -12,
    });
  }

  return null;
}

function validateEsp32(ctx: RuleContext): TestResult | null {
  if (has(ctx, "wire-5v-direct")) {
    return failure(ctx, {
      title: "3.3V Pin Overvoltage",
      funnyMessage: "You connected 5V to a 3.3V pin. The ESP32 has entered spiritual mode.",
      technicalExplanation: "ESP32 IO and supply pins are not 5V tolerant. Direct 5V can permanently damage the chip.",
      whatWentWrong: "A direct 5V wire was selected for the ESP32 design.",
      howToFix: "Use a 3.3V regulator from USB power, then feed the ESP32 with regulated 3.3V.",
      smokeIncrease: 32,
      clientHappinessChange: -22,
    });
  }

  if (!hasAny(ctx, ["cap-100nf", "cap-10uf"])) {
    return failure(ctx, {
      title: "No Decoupling",
      funnyMessage: "The capacitor is missing. Random resets are now a feature.",
      technicalExplanation: "Decoupling capacitors provide local current during fast load changes and reduce supply noise.",
      whatWentWrong: "No decoupling capacitor was selected.",
      howToFix: "Add a 100nF capacitor close to the ESP32 power pins. A 10uF bulk capacitor can also help.",
      smokeIncrease: 12,
      clientHappinessChange: -12,
    });
  }

  if (!has(ctx, "res-10k")) {
    return failure(ctx, {
      title: "Sensor Pull-Up Missing",
      funnyMessage: "Sensor data line is floating. Readings are generated by astrology.",
      technicalExplanation: "Some digital sensor buses need a pull-up resistor so the data line returns to a known high state.",
      whatWentWrong: "No pull-up resistor was included for the sensor data line.",
      howToFix: "Add a 10k ohm pull-up resistor on the sensor data line.",
      smokeIncrease: 8,
      clientHappinessChange: -12,
    });
  }

  return null;
}

function validateLayout(ctx: RuleContext): TestResult | null {
  if (has(ctx, "layout-cap-far")) {
    return failure(ctx, {
      title: "Capacitor Placement Fail",
      funnyMessage: "The capacitor was placed 3 km away from the IC. Emotionally supportive, electrically useless.",
      technicalExplanation: "Decoupling capacitors work best when placed close to the IC power pins with short return paths.",
      whatWentWrong: "A far-away capacitor was selected instead of a near-IC decoupling capacitor.",
      howToFix: "Use the Capacitor Near IC item and place it close to the MCU footprint.",
      smokeIncrease: 10,
      clientHappinessChange: -12,
    });
  }

  if (has(ctx, "inward-connector")) {
    return failure(ctx, {
      title: "Connector Orientation Fail",
      funnyMessage: "Connector faces the enclosure wall. Very secure. Completely unusable.",
      technicalExplanation: "Connectors must face a reachable board edge so cables can be inserted after assembly.",
      whatWentWrong: "The connector is facing inward.",
      howToFix: "Use the edge-facing connector.",
      smokeIncrease: 6,
      clientHappinessChange: -16,
    });
  }

  if (has(ctx, "power-trace-thin")) {
    return failure(ctx, {
      title: "Power Trace Too Thin",
      funnyMessage: "This power trace is suitable for ants, not current.",
      technicalExplanation: "Power traces need enough width to carry current without overheating or dropping too much voltage.",
      whatWentWrong: "A thin power trace was selected.",
      howToFix: "Use a wide power trace for supply routing.",
      smokeIncrease: 14,
      clientHappinessChange: -14,
    });
  }

  if (has(ctx, "crossing-traces")) {
    return failure(ctx, {
      title: "Trace Collision",
      funnyMessage: "Trace collision detected. PCB manufacturer has blocked your number.",
      technicalExplanation: "Unintended copper intersections can short nets together and break the design.",
      whatWentWrong: "Crossing traces were selected.",
      howToFix: "Reroute traces so they do not collide, or use vias and separate layers in a real PCB tool.",
      smokeIncrease: 18,
      clientHappinessChange: -18,
    });
  }

  return null;
}

export function validateDesign(
  level: GameLevel,
  selectedIds: string[],
  attempts: number,
  smokeLevel: number,
  clientHappiness: number,
): TestResult {
  const cost = selectedIds.reduce((sum, componentId) => sum + getComponent(componentId).cost, 0);
  const ctx: RuleContext = { level, selectedIds, cost, attempts, smokeLevel, clientHappiness };

  const levelSpecificResult =
    level.id === "blink-led"
      ? validateBlinkLed(ctx)
      : level.id === "button-bounce"
        ? validateButton(ctx)
        : level.id === "relay-revenge"
          ? validateRelay(ctx)
          : level.id === "esp32-sensor"
            ? validateEsp32(ctx)
            : validateLayout(ctx);

  return levelSpecificResult ?? missingRequired(ctx) ?? success(ctx);
}
