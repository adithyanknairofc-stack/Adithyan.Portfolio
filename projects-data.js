/**
 * projects-data.js
 * Central data store for all portfolio projects.
 * Each project has a unique `id` that maps to its detail page URL:
 *   project.html?id=<project-id>
 *
 * image     → hero image shown on the project detail page
 * cardImage → thumbnail shown in the My Works grid
 */

const PROJECTS = [
  {
    id: "project-1",
    title: 'Rugged Android 7" Tablet for Loco-Pilots',
    image: "./assets/works/HMI_For_Train.png",
    cardImage: "./assets/works/HMI_For_Train.png",
    badges: ["Altium Designer", "6-Layer PCB", "SG520B", "MIPI Display"],
    description: "A high-reliability, rugged tablet motherboard designed for locomotive pilots. Featuring high-speed interfaces like USB 3.1 and MIPI, integrated 5G/LTE and WiFi connectivity, and high-accuracy GNSS positioning with sub-meter precision and automatic antenna switching.",
    photos: [
      "./assets/works/Orginal Pics/rugged tablet/Rugged Tablet.jpg",
      "./assets/works/Orginal Pics/rugged tablet/Mother Board PCB.jpg",
      "./assets/works/Orginal Pics/rugged tablet/Tab Mother Board.jpg",
      "./assets/works/Orginal Pics/rugged tablet/Tab Testing.jpg"
    ],
    overview:
      "Designed a 6-layer custom Android tablet motherboard in Altium Designer based on the Quectel SG520B Smart IoT module (4GB RAM + 64GB ROM) powered by a 12000mAh Li-ion battery system. Built for rugged railway loco-pilot use cases.",
    features: [
      "6-layer custom Android tablet motherboard (Quectel SG520B)",
      "7-inch MIPI CTP display, USB 3.1 interface, ES8388 audio codec",
      "HAA9811 audio amplifier with dual 5W speaker output",
      "5G connectivity with integrated WiFi and Bluetooth antenna interfaces",
      "SIM card and SD card interfaces",
      "Quectel LC29HCA GNSS module with sub-meter accuracy and automatic antenna switching",
    ],
    tech: ["Altium Designer", "Quectel SG520B", "MIPI", "USB 3.1", "5G", "GNSS", "ES8388"],
    challenges:
      "Routing a 6-layer board with USB 3.1 SuperSpeed pairs and MIPI DSI high-speed lanes required meticulous impedance control and via stitching. GNSS antenna isolation from the 5G RF section was achieved through careful shielding and board partitioning.",
  },
  {
    id: "project-2",
    title: "Smart Elevator Monitoring and Control System",
    image: "./assets/works/SMART ELEVATOR CONTROL BOARD.png",
    cardImage: "./assets/works/SMART ELEVATOR CONTROL BOARD.png",
    badges: ["4-Layer PCB", "STM32", "4G LTE", "CAN Bus"],
    description: "An advanced 4-layer controller board for smart elevator monitoring and diagnostics. Features multi-protocol industrial communication (CAN Bus, RS485), 4G LTE remote data logging, an integrated RTC, and battery backup with automatic charging cutoff.",
    photos: [
      "./assets/works/Orginal Pics/smart elevator control/Elevator Control card top side.jpg",
      "./assets/works/Orginal Pics/smart elevator control/Elevator Control card (bottom side).jpg"
    ],
    overview:
      "Designed a 4-layer embedded controller with 12V DC input and reverse polarity protection for smart elevator monitoring. The system integrates 4G LTE remote monitoring, RTC-based periodic data logging, and multi-protocol industrial communication.",
    features: [
      "4-layer PCB with 12V DC input and reverse polarity protection",
      "AP64501 buck converters (12V to 5V/4V) and LDOs for 3.3V STM32F103C6T6 MCU",
      "EC200U 4G LTE module for remote monitoring and data logging with RTC interface",
      "UART to RS485 conversion and CAN interface for industrial data exchange",
      "Logic level translation for inter-system compatibility",
      "3.7V Li-ion battery charging and auto-cutoff circuitry using MCP73831",
      "Op-amp based control with LED/buzzer status indication",
    ],
    tech: ["STM32F103C6T6", "EC200U (4G LTE)", "AP64501", "MCP73831", "RS485", "CAN", "Altium Designer"],
    challenges:
      "Achieving reliable CAN and RS485 communication simultaneously on a single MCU while maintaining low EMI required careful bus termination design and isolated ground planes for each interface domain.",
  },
  {
    id: "project-3",
    title: "Smart STM32F Based TLP for Gas Pipelines",
    image: "./assets/works/tlp main card.png",
    cardImage: "./assets/works/tlp adc card.png",
    badges: ["Ultra-Low Power", "STM32", "NMOS", "µA Operation"],
    description: "An ultra-low power monitoring terminal designed for remote cathodic protection of gas pipelines. Optimizes component choice and standby modes to achieve micro-ampere level current draw, powered by a 12V DC input with NMOS reverse-polarity protection.",
    photos: [
      "./assets/works/Orginal Pics/tlp control/TLP Main control card.jpg",
      "./assets/works/Orginal Pics/tlp control/TLP Device.jpg",
      "./assets/works/Orginal Pics/tlp control/TLP measuring card.jpg",
      "./assets/works/Orginal Pics/tlp control/main control card bottom side.jpg",
      "./assets/works/Orginal Pics/tlp control/TLP Device Setup.jpg"
    ],
    overview:
      "Designed an ultra-low power embedded system with 12V DC input and NMOS-based reverse polarity protection, optimizing component selection for µA-level quiescent current operation. Suitable for remote gas pipeline monitoring and cathodic protection applications.",
    features: [
      "Ultra-low power design targeting µA-level quiescent current",
      "12V DC input with NMOS-based reverse polarity protection",
      "STM32F microcontroller with deep sleep power management",
      "Optimized component selection for minimal standby current draw",
      "Robust design for harsh field deployment environments",
    ],
    tech: ["STM32F", "NMOS", "Low-Power Design", "Altium Designer", "Embedded C"],
    challenges:
      "Achieving µA-level quiescent current required carefully evaluating every component's sleep current spec and eliminating unnecessary pull-up resistors and always-on peripherals. The NMOS reverse polarity protection was selected over diode-based solutions to minimize voltage drop.",
  },
  {
    id: "project-4",
    title: "Smart Wind Turbine Monitoring System",
    image: "./assets/works/wind turbine controller.png",
    cardImage: "./assets/works/wind turbine controller.png",
    badges: ["4-Layer PCB", "LM2596", "4G LTE", "ESP32-WROOM"],
    description: "A 4-layer control board designed for wind turbine diagnostics and telemetry. Integrates high-efficiency buck regulators, motor current/voltage sensors, and multi-channel remote connectivity via 4G LTE and WiFi, optimized for high-noise industrial settings.",
    photos: [
      "./assets/works/Orginal Pics/wind turbine control/Wind turbine main board.jpg"
    ],
    overview:
      "Designed a 4-layer controller PCB for wind turbine health monitoring. Features power architecture using LM2596 buck (12V to 4V) followed by LDO regulation to 3.3V, motor voltage/current sensing, real-time RTC logging, and wireless remote data communication.",
    features: [
      "4-layer PCB with LM2596 buck converter (12V to 4V) and LDO regulation to 3.3V",
      "Motor voltage measurement and current sensing interfaces",
      "PCF8563 RTC for real-time monitoring and logging",
      "EC200U (4G LTE) and ESP32-WROOM (WiFi) for remote data communication",
      "Dedicated ground plane, power distribution, and noise isolation",
      "PCB layout optimized for reliable performance in electrically noisy environments",
    ],
    tech: ["LM2596", "PCF8563 RTC", "EC200U (4G LTE)", "ESP32-WROOM", "Altium Designer", "Current Sensing"],
    challenges:
      "Designing for noise immunity in a motor-drive environment required separate analog and digital ground domains, star-point grounding, and generous decoupling. The LTE antenna placement was validated to avoid interference from switching regulators.",
  },
  {
    id: "project-5",
    title: "Metal 3D Printer Control Board",
    image: "./assets/works/3d metal printer main board.png",
    cardImage: "./assets/works/3d metal printer extruder card.png",
    badges: ["STM32H743", "USB Type-C", "RS232", "Altium Designer"],
    description: "A dual-PCB motion control and extrusion subsystem for industrial metal 3D printers. Powered by an STM32H743 Cortex-M7 MCU, featuring high-power heater control switching, sensor end-stops, USB Type-C, and RS232 interfaces.",
    photos: [
      "./assets/works/Orginal Pics/3d metal printer/Main Mother board.jpg",
      "./assets/works/Orginal Pics/3d metal printer/Extruder card.jpg"
    ],
    overview:
      "Designed two separate 4-layer PCBs (Motherboard + Extruder) in Altium Designer for a metal 3D printer, powered by the STM32H743 (Cortex-M7). Supports high-power heater control, precision motion end-stops, and a full suite of communication interfaces.",
    features: [
      "Two 4-layer PCBs: Motherboard (Top/GND/PWR/Bottom) and Extruder board",
      "STM32H743 (Cortex-M7) as the main processing unit",
      "USB Type-C (power + data), RS232 (external comm), SDIO (SD card)",
      "PWM fan outputs and end-stop inputs",
      "AP64501 buck converter (24-48V to 12V) followed by LDOs for 3.3V MCU supply",
      "MOSFET-based heater control and relay switching circuits",
      "Reverse polarity protection for power input",
    ],
    tech: ["STM32H743 (Cortex-M7)", "AP64501", "USB Type-C", "RS232", "SDIO", "MOSFET", "Altium Designer"],
    challenges:
      "Managing high-current heater switching alongside sensitive MCU logic on the same board required dedicated copper pours for power paths, solid ground plane stitching, and careful MOSFET gate drive design to suppress switching transients.",
  },
  {
    id: "project-6",
    title: "LC29HCA GNSS Card",
    image: "./assets/works/GNSS CARD.png",
    cardImage: "./assets/works/GNSS CARD.png",
    badges: ["GNSS", "LC29HCA", "RF Design", "Sub-Meter Accuracy"],
    description: "A multi-constellation GNSS receiver platform built around the Quectel LC29HCA module. Features sub-meter accuracy, automatic RF antenna switching, and multi-protocol interfaces for high-precision vehicle tracking.",
    photos: [
      "./assets/works/Orginal Pics/gnss card/GNSS Card.jpg"
    ],
    overview:
      "Developed a multi-constellation GNSS receiver platform integrating the Quectel LC29HCA module for sub-meter positioning accuracy. The board features dual GNSS antenna inputs with automatic switching, RF impedance-matched traces, and SPI/UART host interfaces for embedded navigation applications.",
    features: [
      "Quectel LC29HCA GNSS module — GPS, GLONASS, BeiDou, Galileo support",
      "Sub-meter positioning accuracy with SBAS/DGPS augmentation",
      "Automatic switching between internal patch antenna and external SMA antenna",
      "RF layout with 50Ω controlled impedance traces and LNA decoupling",
      "SPI and UART interfaces for host MCU integration",
      "Low-power operating modes for battery-powered field deployments",
      "ESD protection on all RF and I/O ports",
    ],
    tech: ["Quectel LC29HCA", "GNSS", "RF Layout", "50Ω Impedance", "Altium Designer", "SPI", "UART"],
    challenges:
      "Achieving reliable GNSS signal acquisition required precise 50Ω impedance control on the antenna feed line and careful isolation between the RF domain and switching power supply noise. The automatic antenna switching circuit was designed to avoid any RF discontinuity during transitions.",
  },
  {
    id: "project-7",
    title: "LoRaWAN + GSM HAT Module",
    image: "./assets/works/LoRa HAT.png",
    cardImage: "./assets/works/LoRa HAT.png",
    badges: ["LoRa", "SX1302", "SX1250", "EC25 GSM", "Raspberry Pi HAT"],
    description: "A high-performance Raspberry Pi HAT for long-range IoT networks, combining SX1302/SX1250 LoRa modules and EC25 GSM/LTE cellular backup. Focuses on low-EMI RF layouts with optimized grounding and via stitching.",
    photos: [
      "./assets/works/LoRa HAT.png"
    ],
    overview:
      "Designed a 4-layer Raspberry Pi HAT integrating SX1302 LoRa baseband, SX1250 RF front-end, and EC25 GSM module for long-range IoT communication. RF PCB layout uses controlled grounding, via stitching, and analog/digital isolation to minimize EMI.",
    features: [
      "4-layer Raspberry Pi HAT form factor",
      "SX1302 LoRa baseband + SX1250 RF front-end for long-range IoT",
      "EC25 GSM/LTE module for cellular fallback connectivity",
      "RF PCB layout with controlled grounding and via stitching",
      "Isolation between analog, digital, and high-frequency sections to minimize EMI",
      "Validated using Semtech and Quectel reference designs",
      "Full BOM, Gerber, NC drill, and pick-and-place files generated",
    ],
    tech: ["SX1302", "SX1250", "EC25 (GSM/LTE)", "LoRaWAN", "Altium Designer", "RF Design", "Raspberry Pi HAT"],
    challenges:
      "Coexistence of LoRa RF, GSM cellular, and digital SPI/UART signals on a compact HAT required careful RF shielding strategy, proper antenna port isolation, and avoiding sensitive RF traces crossing digital switching noise domains.",
  },
  {
    id: "project-8",
    title: "My Personal Projects",
    image: "./assets/works/personal_projects_cover.png",
    cardImage: "./assets/works/personal_projects_cover.png",
    badges: ["DIY", "Embedded", "Open Source"],
    description: "A curated collection of side-projects, open-source PCB designs, and experimental electronics built for hobbyist learning and hardware prototyping.",
    photos: [
      "./assets/works/personal_projects_cover.png"
    ],
    overview:
      "A collection of personal embedded electronics projects built outside of work — hobby experiments, open-source contributions, and self-driven explorations in hardware design, firmware, and prototyping.",
    features: [
      "Self-initiated hardware and firmware experiments",
      "Open-source PCB designs and schematics",
      "Prototype builds using dev boards and custom PCBs",
      "Exploration of new components, ICs, and communication protocols",
    ],
    tech: ["STM32", "ESP32", "Arduino", "Altium Designer", "KiCad", "Embedded C"],
    challenges:
      "Balancing personal project work alongside professional responsibilities while pushing into unfamiliar hardware territory — each project is an opportunity to explore areas outside the day-to-day scope of professional work.",
    // Rendered as individual project cards on project.html?id=project-8
    subprojects: [
      {
        title: "Timetable Manager for Staff Rooms & Classrooms",
        mcu: "ATmega328P",
        tag: "PG Main Project",
        photos: [
          { src: "./assets/works/personal/timetable-manager-photo.jpg", caption: "Timetable Manager" },
          { src: "./assets/works/personal/timetable-manager-schematic.png", caption: "Schematic Diagram" },
          { src: "./assets/works/personal/timetable-manager-pcb-top.png", caption: "PCB - Top Layer" },
          { src: "./assets/works/personal/timetable-manager-pcb-bottom.png", caption: "PCB - Bottom Layer" },
        ],
        description: [
          "The Timetable Manager project is designed to automate the display and announcement of schedule details for an educational institution. The system is powered by an Atmega 328PU microcontroller, which controls the entire process and interfaces with a 20×4 LCD display to show the timetable, current date, and time. The real-time data is fetched using a DS 1307 RTC module, ensuring accurate timekeeping, even in the event of a power failure. The system also uses a TF 16P MP3 SD card module to store audio files, and a PAM8403 amplifier is employed to amplify the audio for announcement of faculty names and subjects at the start of each period through a 3W loudspeaker. The system is powered by two 18650 Li-Ion cells regulated by a LM 7805 voltage regulator, ensuring smooth operation with a 5V supply.",
          "The PCB for this project was designed in Proteus and fabricated using the etching process. The system is mounted on a double-layer PCB, which houses all components efficiently. Key features include LED indicators for power and time synchronization. In addition to the core features, the device is equipped with a preloaded timetable within the program. Future plans include the integration of RFID detection for attendance registration and a manual entry option for updating timetable data, making it even more dynamic and user-friendly.",
        ],
        tech: ["ATmega328P", "DS1307 RTC", "20×4 LCD", "TF-16P MP3", "PAM8403", "Proteus", "Double-Layer PCB"],
      },
      {
        title: "Obstructive Parking Detector",
        mcu: "ATmega8A",
        photos: [
          { src: "./assets/works/personal/parking-detector-photo.jpg", caption: "Obstructive Parking Detector" },
          { src: "./assets/works/personal/parking-detector-schematic.png", caption: "Schematic Diagram" },
          { src: "./assets/works/personal/parking-detector-pcb-bottom.png", caption: "PCB - Bottom Layer" },
        ],
        description: [
          "The Obstructive Parking Detection Device with Parking assistance is designed to detect obstacles and assist in parking by using ultrasonic sensors to monitor the left and right sides of the vehicle. The main controller of the system is the ATmega8A microcontroller, which processes the inputs from the ultrasonic sensors to detect obstacles. In Mode 1 (Obstructive Parking Detection), when an obstruction is detected, side-specific LEDs light up, a buzzer sounds, and detailed information is displayed on the I2C LCD screen. In Mode 2 (Parking Assistance), the system provides real-time feedback to guide the driver during parking, using distance data displayed on the LCD.",
          "The device is powered by two 3.7V Li-ion batteries, which are connected in series to give a total of 7.4V. This voltage is regulated to 5V using an LM7805 voltage regulator to provide the necessary power to the system. The ultrasonic sensors emit high-frequency sound waves and measure the time it takes for the waves to return after hitting an object. The ATmega8A microcontroller calculates the distance of the obstacle based on the time delay and activates the appropriate feedback mechanisms. The custom PCB was designed in Proteus 8.7, ensuring that all the components are properly connected. The PCB was fabricated using the etching process, which involved drilling, soldering, and component placement.",
        ],
        tech: ["ATmega8A", "Ultrasonic Sensors", "I2C LCD", "LM7805", "Proteus 8.7", "Etched PCB"],
      },
      {
        title: "Alcohol Detection & Engine Locking System",
        mcu: "ATmega8A",
        photos: [
          { src: "./assets/works/personal/alcohol-engine-lock-photo.jpg", caption: "Alcohol Detection & Engine Locking System" },
          { src: "./assets/works/personal/alcohol-engine-lock-schematic.png", caption: "Schematic Diagram" },
          { src: "./assets/works/personal/alcohol-engine-lock-pcb-bottom.png", caption: "PCB - Bottom Layer" },
        ],
        description: [
          "The Alcohol Detection & Engine Locking System is designed to prevent drunk driving by detecting alcohol in the driver’s breath and taking automated actions to ensure road safety. The system uses an MQ-3 alcohol sensor module to detect alcohol content in the driver’s breath. Powered by two 3.7V Li-ion batteries regulated to 5V using the LM7805 voltage regulator, the system ensures a steady power supply to all its components, while a 7.4V supply is provided separately for powering the motor through an L293D H-Bridge motor driver. The ATmega8A microcontroller serves as the heart of the system, processing the data from the sensor to determine alcohol levels in the driver’s breath and controlling the motor for engine locking operations.",
          "When alcohol is detected, if the alcohol level is within safe limits, the 16x2 LCD displays a message indicating normal alcohol levels. However, if the detected alcohol level exceeds the predefined threshold, the system triggers an audible alarm using a buzzer and displays a warning message such as “Alcohol Detected” on the LCD. The system also disables the engine, preventing it from starting or shutting it down in a specified time while driving if alcohol is detected. The user has control over the engine through a start-stop button, allowing manual operation of the vehicle. Designed to enhance road safety, the system uses automated detection and response to ensure that only sober drivers can operate the vehicle, effectively reducing the risks associated with drunk driving. The PCB for the system was designed in Proteus and fabricated using the etching process.",
        ],
        tech: ["ATmega8A", "MQ-3 Sensor", "L293D", "16x2 LCD", "LM7805", "Proteus"],
      },
      {
        title: "IoT LPG Alert System",
        mcu: "ESP8266",
        photos: [
          { src: "./assets/works/personal/iot-lpg-alert-photo.jpg", caption: "IoT LPG Alert System" },
          { src: "./assets/works/personal/iot-lpg-alert-schematic.png", caption: "Schematic Diagram" },
          { src: "./assets/works/personal/iot-lpg-alert-pcb-bottom.png", caption: "PCB - Bottom Layer" },
        ],
        description: [
          "The IoT-Enabled LPG Alert System is designed to provide real-time monitoring of LPG gas leakage, ensuring safety in environments where gas is used. The system utilizes an ESP-8266 NodeMCU microcontroller, which is equipped with Wi-Fi capabilities to transmit data to a smartphone via a web server. The MQ-3 Gas sensor is used to detect the presence of LPG gas in the atmosphere. If the gas concentration exceeds a predefined threshold, the system triggers an alert by activating a LED and buzzer to notify users of the danger. The ESP-8266 NodeMCU reads the analog values from the gas sensor and sends the gas concentration data to the web server, allowing users to monitor the gas levels remotely.",
          "When the gas level increases beyond a safe limit, the system responds by turning on the LED to provide a visual warning and activating the buzzer, which increases in volume according to the gas concentration. This real-time feedback is critical for immediate action, ensuring the safety of the environment. The system is powered by a standard power supply, with the ESP-8266 NodeMCU using its Wi-Fi capability to communicate the gas level to smartphones, allowing users to take necessary precautions. The custom PCB for this system was designed in Proteus and fabricated using the etching process.",
        ],
        tech: ["ESP8266 NodeMCU", "Wi-Fi", "Web Server", "MQ-3 Gas Sensor", "Proteus", "IoT"],
      },
      {
        title: "Heart Rate & Body Temperature Monitoring System",
        mcu: "ATmega328P",
        photos: [
          { src: "./assets/works/personal/heart-rate-monitor-photo.jpg", caption: "Heart Rate & Body Temperature Monitoring System" },
          { src: "./assets/works/personal/heart-rate-monitor-schematic.png", caption: "Schematic Diagram" },
          { src: "./assets/works/personal/heart-rate-monitor-pcb-bottom.png", caption: "PCB - Bottom Layer" },
        ],
        description: [
          "The Heart Rate & Temperature Monitoring System is designed to measure and display both heart rate and body temperature using the MAX30102 sensor module. The sensor operates by emitting red and infrared light through the fingertip and detecting the amount of light absorbed by the blood, which allows the system to calculate heart rate and SpO2 (blood oxygen saturation). The system is controlled by an Atmega328PU microcontroller, which processes the sensor data and displays it on a 16×2 LCD.",
          "This device has three modes: heart rate mode, temperature mode, and view mode. In heart rate mode, the system measures and displays the user's heart rate (BPM). If the sensor does not detect a finger, it shows a \"No finger detected\" message. In temperature mode, the system measures and displays the user's body temperature. The user can switch between heart rate and temperature modes using a tactile push button. The view mode allows the user to view both heart rate and temperature readings for a specified duration of 5 seconds, without changing the active mode. The system is powered by two 3.2V Li-ion cells (7.4V total), regulated to 5V using a 7805 voltage regulator, ensuring reliable operation. The device’s PCB was designed in Proteus and fabricated through the etching process for a compact, user-friendly design.",
        ],
        tech: ["ATmega328P", "MAX30102", "SpO2 / BPM", "16×2 LCD", "7805", "Proteus"],
      },
      {
        title: "Automated Cloth Line Retrieval System",
        mcu: "ATmega8A",
        photos: [
          { src: "./assets/works/personal/cloth-line-retrieval-photo.jpg", caption: "Cloth Line Retrieval System" },
          { src: "./assets/works/personal/cloth-line-retrieval-schematic.png", caption: "Schematic Diagram" },
          { src: "./assets/works/personal/cloth-line-retrieval-pcb-bottom.png", caption: "PCB - Bottom Layer" },
        ],
        description: [
          "The Automated Cloth Line Retrieval System is designed to retract a cloth line automatically when it detects rain or darkness. The system uses an ATmega8A microcontroller, which processes inputs from a rain sensor and an LDR sensor to determine the environmental conditions. The reed switch monitors the position of the cloth line. When rain or low light is detected, the microcontroller activates the L293D motor driver to operate the motor that pulls the cloth line in. The system alerts the user with a bi-color LED and a buzzer. The user can manually retract the cloth line using a reset button.",
          "The system is powered by two 3.7V Li-ion batteries, connected in series to form 7.4V. This voltage is regulated to 5V using the LM7805 voltage regulator, which powers the system. The rain sensor detects water droplets, while the LDR sensor monitors ambient light levels to detect whether it is dark. The reed switch ensures that the motor does not retract the cloth line if it is already in its desired position. The custom PCB was designed in Proteus 8.7 and fabricated using the etching process.",
        ],
        tech: ["ATmega8A", "Rain Sensor", "LDR", "Reed Switch", "L293D", "Proteus 8.7"],
      },
      {
        title: "Automatic Obstacle Avoidance Vehicle",
        mcu: "ATmega16",
        tag: "UG Main Project",
        photos: [
          { src: "./assets/works/personal/obstacle-avoidance-vehicle-photo.jpg", caption: "Automatic Obstacle Avoidance Vehicle" },
        ],
        description: [],
        tech: ["ATmega16", "Ultrasonic Sensor", "Motor Driver", "Robotics"],
      },
      {
        title: "Breath Alcohol Level Detector",
        mcu: "LM3914",
        tag: "UG Mini Project",
        photos: [
          { src: "./assets/works/personal/breath-alcohol-detector-photo.jpg", caption: "Breath Alcohol Level Detector" },
        ],
        description: [],
        tech: ["LM3914", "MQ-3 Sensor", "LED Bar Graph", "Analog Design"],
      },
      {
        title: "Smart Energy Saving Iron Box with Automatic Shutdown System",
        mcu: "ATtiny85",
        photos: [
          { src: "./assets/works/personal/smart-iron-box-photo-1.jpg", caption: "Smart Energy Saving Iron Box" },
          { src: "./assets/works/personal/smart-iron-box-photo-2.jpg", caption: "Smart Energy Saving Iron Box" },
        ],
        description: [],
        tech: ["ATtiny85", "Relay", "Auto Shutdown", "Energy Saving"],
      },
      {
        title: "Agriculture Irrigation Monitoring System",
        mcu: "Arduino UNO",
        photos: [
          { src: "./assets/works/personal/irrigation-monitor-photo.jpg", caption: "Agriculture Irrigation Monitoring System" },
        ],
        description: [],
        tech: ["Arduino UNO", "Temperature & Humidity", "Relay", "16x2 LCD"],
      },
      {
        title: "Line Follower Robot",
        mcu: "Arduino Uno",
        photos: [
          { src: "./assets/works/personal/line-follower-robot-photo.jpg", caption: "Line Follower Robot" },
        ],
        description: [],
        tech: ["Arduino Uno", "IR Sensors", "Motor Driver", "Robotics"],
      },
    ],
  },
];

