# Industrial automation glossary, Arabic and English

52 terms used in PLC programming, instrumentation, hazardous areas and industrial networks. Each one has an Arabic name, an English name and a short definition in both languages, ready as [JSON](glossary.json) and [CSV](glossary.csv).

<div dir="rtl">

قاموس مصطلحات الأتمتة الصناعية بالعربي والإنكليزي: 52 مصطلحاً في برمجة PLC وأجهزة القياس والمناطق الخطرة والشبكات الصناعية، ولكل مصطلح تعريف قصير باللغتين. الملف `glossary.csv` يفتح مباشرة في Excel، والتعريف العربي في صفحة كل مصطلح وفي الملفات.

</div>

Read it with full explanations at [husseinfadhel.com/en/glossary](https://husseinfadhel.com/en/glossary) ([بالعربي](https://husseinfadhel.com/ar/glossary)).

## Use it

For subtitles, manuals, HMI screens, course material, or as a reference list for a translator or a language model.

```json
{
  "id": "interlock",
  "abbr": null,
  "category": "control-logic",
  "ar": { "term": "...", "definition": "..." },
  "en": { "term": "Interlock", "definition": "..." },
  "related": ["seal-in", "permissive"]
}
```

`abbr` is the abbreviation, code word or standard number when the term has one. `related` holds ids of other terms in the file.

## Terms

<!-- terms -->

### PLC basics | أساسيات PLC

| English | العربية | Definition |
|---|---|---|
| [Programmable logic controller (PLC)](https://husseinfadhel.com/en/glossary/plc) | [المتحكم المنطقي القابل للبرمجة PLC](https://husseinfadhel.com/ar/glossary/plc) | An industrial computer built to control machines and processes: it reads sensors and switches, runs the control program, and drives motors and valves, repeatedly and reliably. |
| [IEC 61131-3](https://husseinfadhel.com/en/glossary/iec-61131-3) | [معيار IEC 61131-3](https://husseinfadhel.com/ar/glossary/iec-61131-3) | The international standard that unified PLC programming: five languages, the data types, the program organization units and the standard function blocks. |
| [Scan cycle](https://husseinfadhel.com/en/glossary/scan-cycle) | [دورة المسح](https://husseinfadhel.com/ar/glossary/scan-cycle) | The loop a PLC repeats thousands of times a minute: read the inputs, run the program top to bottom, write the outputs. |
| [Process image](https://husseinfadhel.com/en/glossary/process-image) | [صورة المداخل والمخارج](https://husseinfadhel.com/ar/glossary/process-image) | A copy in controller memory of every input and output, refreshed once at the start and once at the end of each scan. |
| [Watchdog timer](https://husseinfadhel.com/en/glossary/watchdog-timer) | [المؤقت الحارس Watchdog](https://husseinfadhel.com/ar/glossary/watchdog-timer) | A timer in the controller firmware that stops execution and raises a fault if one scan takes longer than allowed. |
| [Task](https://husseinfadhel.com/en/glossary/plc-task) | [المهمة Task](https://husseinfadhel.com/ar/glossary/plc-task) | The scheduling unit in a controller: which programs run, how often, and at what priority. |
| [Program organization unit (POU)](https://husseinfadhel.com/en/glossary/pou) | [وحدة تنظيم البرنامج POU](https://husseinfadhel.com/ar/glossary/pou) | The unit every piece of PLC code lives in. The standard defines three: PROGRAM, FUNCTION and FUNCTION_BLOCK. |
| [Function block (FB)](https://husseinfadhel.com/en/glossary/function-block) | [الكتلة الوظيفية FUNCTION_BLOCK](https://husseinfadhel.com/ar/glossary/function-block) | A unit with inputs, outputs and internal memory that persists between scans, used by declaring an instance of it. |
| [Function (FUN)](https://husseinfadhel.com/en/glossary/function-iec) | [الدالة FUNCTION](https://husseinfadhel.com/ar/glossary/function-iec) | A unit that takes inputs and returns one value with no memory at all: the same inputs always give the same result. |
| [PROGRAM](https://husseinfadhel.com/en/glossary/program-pou) | [البرنامج PROGRAM](https://husseinfadhel.com/ar/glossary/program-pou) | The top program organization unit: bound to a task, executed cyclically, and keeping its variables between scans. |
| [CODESYS](https://husseinfadhel.com/en/glossary/codesys) | [CODESYS](https://husseinfadhel.com/ar/glossary/codesys) | A vendor-independent IEC 61131-3 development environment, used as the base for many manufacturers including Beckhoff, WAGO and Schneider. |

### Languages and data types | لغات البرمجة وأنواع البيانات

| English | العربية | Definition |
|---|---|---|
| [Structured Text (ST)](https://husseinfadhel.com/en/glossary/structured-text) | [لغة Structured Text (ST)](https://husseinfadhel.com/ar/glossary/structured-text) | A textual programming language in IEC 61131-3 resembling Pascal, used for complex PLC logic, calculations and state machines. |
| [Ladder logic (LD)](https://husseinfadhel.com/en/glossary/ladder-logic) | [مخطط السلّم Ladder](https://husseinfadhel.com/ar/glossary/ladder-logic) | A graphical PLC language drawn like relay circuits: rails, contacts and coils. The most widely used language in maintenance. |
| [CASE statement](https://husseinfadhel.com/en/glossary/case-statement) | [تعليمة CASE](https://husseinfadhel.com/ar/glossary/case-statement) | A selection statement that runs one branch depending on an integer or enumerated value. It is what state machines in ST are built from. |
| [IF statement](https://husseinfadhel.com/en/glossary/if-statement) | [تعليمة IF](https://husseinfadhel.com/ar/glossary/if-statement) | The conditional in ST: IF ... THEN ... ELSIF ... ELSE ... END_IF. The most used statement in the language. |
| [Boolean expression](https://husseinfadhel.com/en/glossary/boolean-expression) | [التعبير المنطقي](https://husseinfadhel.com/ar/glossary/boolean-expression) | An expression whose result is TRUE or FALSE, built from comparisons and the operators AND, OR, XOR and NOT. |
| [Operator precedence](https://husseinfadhel.com/en/glossary/operator-precedence) | [أولوية المعاملات](https://husseinfadhel.com/ar/glossary/operator-precedence) | The order an expression is evaluated in: brackets, then negation, then multiply and divide, then add and subtract, then comparisons, then AND, XOR and OR. |
| [Integer division](https://husseinfadhel.com/en/glossary/integer-division) | [القسمة الصحيحة](https://husseinfadhel.com/ar/glossary/integer-division) | Dividing two integers in ST gives an integer and the fraction is dropped, which is a common cause of an unexpected zero. |
| [Type conversion](https://husseinfadhel.com/en/glossary/type-conversion) | [التحويل بين الأنواع](https://husseinfadhel.com/ar/glossary/type-conversion) | Explicit functions that move a value between types, such as INT_TO_REAL, REAL_TO_INT, TRUNC and TIME_TO_DINT. |
| [Data type](https://husseinfadhel.com/en/glossary/data-type) | [نوع البيانات](https://husseinfadhel.com/ar/glossary/data-type) | The classification that fixes a variable size, value range and permitted operations: BOOL, INT, DINT, REAL, TIME and the rest. |
| [Retained variable (RETAIN)](https://husseinfadhel.com/en/glossary/retain-variable) | [المتغير المحفوظ RETAIN](https://husseinfadhel.com/ar/glossary/retain-variable) | A variable held in retentive memory, so it keeps its value through a power cut and restart. |
| [Siemens SCL](https://husseinfadhel.com/en/glossary/scl-siemens) | [لغة SCL في Siemens](https://husseinfadhel.com/ar/glossary/scl-siemens) | The Siemens name for Structured Text in TIA Portal and STEP 7: IEC 61131-3 compatible with its own conventions. |

### Control logic | منطق التحكم

| English | العربية | Definition |
|---|---|---|
| [Seal-in (latch)](https://husseinfadhel.com/en/glossary/seal-in) | [الإمساك الذاتي Seal-in](https://husseinfadhel.com/ar/glossary/seal-in) | A pattern that keeps an output running after a momentary button press, by feeding the output back into its own start condition. |
| [Interlock](https://husseinfadhel.com/en/glossary/interlock) | [التشابك Interlock](https://husseinfadhel.com/ar/glossary/interlock) | A condition that prevents a device from starting, or stops it, to protect the process or people, whatever the operator wants. |
| [Permissive](https://husseinfadhel.com/en/glossary/permissive) | [شرط السماح Permissive](https://husseinfadhel.com/ar/glossary/permissive) | A condition that must be true before a device is allowed to start, but which does not stop it once it is running. |
| [On-delay timer (TON)](https://husseinfadhel.com/en/glossary/ton-timer) | [مؤقت التأخير في التشغيل TON](https://husseinfadhel.com/ar/glossary/ton-timer) | A standard function block whose output Q becomes true after IN has stayed true for PT without interruption, and resets as soon as IN drops. |
| [Off-delay timer (TOF)](https://husseinfadhel.com/en/glossary/tof-timer) | [مؤقت التأخير في الإطفاء TOF](https://husseinfadhel.com/ar/glossary/tof-timer) | A block whose output Q stays true for PT after IN goes false, then drops. |
| [Rising edge detection (R_TRIG)](https://husseinfadhel.com/en/glossary/rising-edge) | [كشف الحافة الصاعدة R_TRIG](https://husseinfadhel.com/ar/glossary/rising-edge) | A block whose output Q gives a one-scan pulse at the moment input CLK goes from false to true. |
| [One-shot](https://husseinfadhel.com/en/glossary/one-shot) | [النبضة الواحدة One-shot](https://husseinfadhel.com/ar/glossary/one-shot) | Logic that performs an action once when an event happens, instead of every scan the condition stays true. |
| [SR and RS flip-flops](https://husseinfadhel.com/en/glossary/sr-flip-flop) | [القلابات SR و RS](https://husseinfadhel.com/ar/glossary/sr-flip-flop) | Two standard blocks that hold a boolean state: SR is set-dominant, RS is reset-dominant. |
| [State machine](https://husseinfadhel.com/en/glossary/state-machine) | [آلة الحالات State machine](https://husseinfadhel.com/ar/glossary/state-machine) | A pattern where the process is in exactly one known state at a time and moves between states on defined conditions. |
| [Step timeout](https://husseinfadhel.com/en/glossary/step-timeout) | [مهلة الخطوة Step timeout](https://husseinfadhel.com/ar/glossary/step-timeout) | A timer watching each step of a sequence: if the step does not finish in its expected time, raise a fault instead of waiting forever. |

### Signals, control and alarms | الإشارات والتحكم والإنذارات

| English | العربية | Definition |
|---|---|---|
| [PID controller](https://husseinfadhel.com/en/glossary/pid-controller) | [متحكم PID](https://husseinfadhel.com/ar/glossary/pid-controller) | A control algorithm that computes its output from the difference between the setpoint (SP) and the measured value (PV), in three parts: proportional, integral and derivative. |
| [4-20 mA signal](https://husseinfadhel.com/en/glossary/4-20ma) | [إشارة 4-20mA](https://husseinfadhel.com/ar/glossary/4-20ma) | The most widely used analogue signal in industrial measurement: 4 mA is the bottom of the range and 20 mA the top, and current, unlike voltage, is not affected by cable length. |
| [HART protocol](https://husseinfadhel.com/en/glossary/hart) | [بروتوكول HART](https://husseinfadhel.com/ar/glossary/hart) | A digital protocol carried on top of the 4-20 mA signal itself, allowing transmitter configuration, reading and diagnostics without interrupting the analogue measurement. |
| [Analogue scaling](https://husseinfadhel.com/en/glossary/analog-scaling) | [تحجيم الإشارة التناظرية](https://husseinfadhel.com/ar/glossary/analog-scaling) | Turning the raw count from an input card into an engineering unit an operator understands: metres, bar or degrees. |
| [NAMUR NE43](https://husseinfadhel.com/en/glossary/namur-ne43) | [معيار NAMUR NE43](https://husseinfadhel.com/ar/glossary/namur-ne43) | A recommendation defining current bands outside 4-20 mA that signal a sensor fault rather than a valid measurement. |
| [Alarm deadband](https://husseinfadhel.com/en/glossary/alarm-deadband) | [نطاق ميت للإنذار Deadband](https://husseinfadhel.com/ar/glossary/alarm-deadband) | A gap between the value that raises an alarm and the value that clears it, so the alarm does not chatter around the trip point. |
| [ISA-18.2](https://husseinfadhel.com/en/glossary/isa-18-2) | [معيار الإنذارات ISA-18.2](https://husseinfadhel.com/ar/glossary/isa-18-2) | The alarm management standard for process industries: the alarm lifecycle from design to review, and the alarm rates considered acceptable. |
| [Anti-windup](https://husseinfadhel.com/en/glossary/anti-windup) | [منع تراكم التكامل Anti-windup](https://husseinfadhel.com/ar/glossary/anti-windup) | Handling that stops the integral term of a PID from growing without limit while the output is saturated at its high or low clamp. |

### Hazardous areas | المناطق الخطرة

| English | العربية | Definition |
|---|---|---|
| [ATEX](https://husseinfadhel.com/en/glossary/atex) | [ATEX](https://husseinfadhel.com/ar/glossary/atex) | The European directive setting requirements for equipment used in explosive atmospheres; the name comes from the French ATmosphères EXplosibles. |
| [IECEx](https://husseinfadhel.com/en/glossary/iecex) | [IECEx](https://husseinfadhel.com/ar/glossary/iecex) | The international certification scheme for equipment in explosive atmospheres, run by the IEC and based on the IEC 60079 series of standards. |
| [Equipment Protection Level (EPL)](https://husseinfadhel.com/en/glossary/epl) | [مستوى حماية المعدات EPL](https://husseinfadhel.com/ar/glossary/epl) | The equipment protection level states how safe a device is as an ignition source, and maps directly to the zones where it may be used. |
| [Hazardous-area zones (Zone 0, 1, 2)](https://husseinfadhel.com/en/glossary/hazardous-area-zones) | [تصنيف المناطق الخطرة (Zone 0 و 1 و 2)](https://husseinfadhel.com/ar/glossary/hazardous-area-zones) | Dividing a site by the likelihood of an explosive atmosphere: Zone 0 continuously or for long periods, Zone 1 likely in normal operation, Zone 2 rarely and briefly. |
| [Temperature class (T1 to T6)](https://husseinfadhel.com/en/glossary/temperature-class) | [صنف الحرارة (T1 إلى T6)](https://husseinfadhel.com/ar/glossary/temperature-class) | The highest temperature a device’s surface can reach; it must stay below the auto-ignition temperature of the gas on site. |
| [Gas groups (IIA, IIB, IIC)](https://husseinfadhel.com/en/glossary/gas-groups) | [مجموعات الغاز (IIA و IIB و IIC)](https://husseinfadhel.com/ar/glossary/gas-groups) | Gases classified by how easily they ignite and pass a flame: IIA least severe (propane), IIB (ethylene), IIC most severe (hydrogen, acetylene). |
| [Flameproof protection (Ex d)](https://husseinfadhel.com/en/glossary/flameproof-ex-d) | [الحماية المقاومة للهب Ex d](https://husseinfadhel.com/ar/glossary/flameproof-ex-d) | A protection concept that lets an explosion happen inside the enclosure, which withstands it and cools the escaping flame through its gaps so the surrounding atmosphere does not ignite. |
| [Intrinsic safety (Ex i)](https://husseinfadhel.com/en/glossary/intrinsic-safety-ex-i) | [الأمان الذاتي Ex i](https://husseinfadhel.com/ar/glossary/intrinsic-safety-ex-i) | A protection concept that limits the electrical energy in a circuit so it cannot produce an igniting spark or heat, even under fault conditions. |

### Networks and monitoring | الشبكات والمراقبة

| English | العربية | Definition |
|---|---|---|
| [Modbus protocol](https://husseinfadhel.com/en/glossary/modbus) | [بروتوكول Modbus](https://husseinfadhel.com/ar/glossary/modbus) | A simple, open industrial protocol dating from 1979: a client asks, servers answer from numbered registers. It runs over RS485 (RTU) or Ethernet (TCP). |
| [MQTT protocol](https://husseinfadhel.com/en/glossary/mqtt) | [بروتوكول MQTT](https://husseinfadhel.com/ar/glossary/mqtt) | A lightweight publish/subscribe messaging protocol through a broker, ideal for carrying sensor data from remote sites to a server. |
| [SCADA](https://husseinfadhel.com/en/glossary/scada) | [نظام SCADA](https://husseinfadhel.com/ar/glossary/scada) | Supervisory control and data acquisition: collects readings from distributed controllers and sensors, presents them to operators, and manages alarms, commands and history. |
| [Edge computing](https://husseinfadhel.com/en/glossary/edge-computing) | [الحوسبة الطرفية (Edge computing)](https://husseinfadhel.com/ar/glossary/edge-computing) | Processing data close to where it is produced, on site, instead of sending everything to the server: filtering, calculations and local decisions. |

<!-- /terms -->

## How the Arabic is chosen

The goal is what engineers in the field say and read, with the English word kept next to it when that is what is written on the device or in the software. Usage differs between Arab countries, so a better or more common word is welcome.

## Add or correct a term

Edit `glossary.json`, then run `npm run build` and `npm test` (Node 20 or later, no dependencies), and open a pull request. If you do not use Git, open an issue with the term, your Arabic wording and where it is used.

The definitions are short explanations, not the text of any standard. For design or safety decisions use the standard itself.

## Related

- [structured-text-by-example](https://github.com/husseinfadhelx/structured-text-by-example): 34 programs you can run in the browser
- [automation-field-tools](https://github.com/husseinfadhelx/automation-field-tools): 4-20 mA, Modbus RTU and Ex marking tools

## Author and licence

Hussein Fadhel Al-Ali, control, automation and IIoT engineer, Basra, Iraq. [husseinfadhel.com](https://husseinfadhel.com)

[CC BY 4.0](LICENSE): use it anywhere, also commercially, and credit "Hussein Fadhel Al-Ali, husseinfadhel.com".
