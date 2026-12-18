// EDIT YOUR CONTENT HERE. Files in the public folder are used as '/file-name'.

export const profile = {
  name: 'Troy Rojo',
  fullName: 'Troy Melecio Rojo',
  email: 'Rojotroy40@gmail.com',
  phone: '0906 616 3352',
  phoneHref: '+639066163352',
  location: 'Tankulan, Manolo Fortich, Bukidnon',
  github: 'https://github.com/troyikz01',
  linkedin: 'https://www.linkedin.com/in/troy-rojo-b72024386',
  cv: 'Troy-Rojo-CV.pdf',
};

export const roles = ['IoT Developer', 'Web Developer', 'Networking Learner'];

export interface Project {
  name: string; tag: string; description: string;
  stack: string[]; demo: string; preview: string; github?: string; prototype?: string; wide?: boolean;
}

export const projects: Project[] = [
  { name: 'Traffic Light Controller', tag: 'Live system', wide: true, stack: ['esp32', 'supabase', 'vercel'],
    description: 'This is the real control page for my ESP32 traffic light. It switches between manual and auto mode and sets the red, amber, and green timers. The ESP32 reads it through Supabase every 2 seconds.',
    demo: 'https://esp-32-traffic-light.vercel.app/', preview: 'https://esp-32-traffic-light.vercel.app/' },
  { name: 'AdlaWatt', tag: 'Capstone project', stack: ['html5', 'javascript', 'github'],
    description: 'An off-grid solar energy harvesting system with a mobile app for monitoring the solar input, a 60Ah battery bank, plug-in load alerts, and energy trends.',
    demo: 'https://github.com/Team-AdlaWatt/AdlaWatt', preview: 'adlawatt-prototype.html', prototype: 'adlawatt-prototype.html' },
  { name: 'SmartBin IoT Dashboard', tag: 'IoT + Web', stack: ['esp32', 'supabase', 'javascript'],
    description: 'A live dashboard for two smart bins (biodegradable and non-biodegradable). It shows fill levels, controls the servo lids, and logs activity in real time.',
    demo: 'https://troyikz01.github.io/IOT-dashboard/', preview: 'https://troyikz01.github.io/IOT-dashboard/', github: 'https://github.com/troyikz01/IOT-dashboard' },
  { name: 'Heat Safety Monitor', tag: 'IoT + Web', stack: ['esp32', 'supabase', 'javascript'],
    description: 'Tracks temperature, humidity, and heat index in Barangay Tankulan, with history charts and an alert threshold you can set.',
    demo: 'https://troyikz01.github.io/ESP-32/', preview: 'https://troyikz01.github.io/ESP-32/', github: 'https://github.com/troyikz01/ESP-32' },
  { name: 'ESP32 LED Control', tag: 'IoT + Web', stack: ['esp32', 'supabase', 'vercel'],
    description: 'A web controller for two LEDs on an ESP32 with steady, slow, medium, fast, and strobe blink modes.',
    demo: 'https://esp-32-led-control.vercel.app/', preview: 'https://esp-32-led-control.vercel.app/' },
];

export interface Tech { name: string; logo: string; invert?: boolean }
const L = (name: string, file: string, invert = false): Tech => ({ name, logo: file, invert });

export const techGroups: Record<string, Tech[]> = {
  Web: [L('HTML', 'html5.svg'), L('CSS', 'css3.svg'), L('JavaScript', 'javascript.svg'), L('TypeScript', 'typescript.svg'),
        L('React', 'react.svg'), L('PHP', 'php.svg'), L('Java', 'java.svg'), L('Supabase', 'supabase.svg')],
  'IoT & Networking': [L('ESP32', 'esp32.svg'), L('C++', 'cplusplus.svg'), L('Packet Tracer', 'packet-tracer.png')],
  Tools: [L('VS Code', 'vscode.svg'), L('GitHub', 'github.svg', true), L('Figma', 'figma.svg'), L('Vercel', 'vercel.svg', true)],
};

export const labs = [
  { title: 'Network Lab 1: Multi-department Network',
    description: 'A multi-department network I built in Cisco Packet Tracer, with VLANs, a server room, and IP addressing. Click the picture to enlarge it, or download the file and open it in Packet Tracer.',
    file: 'Rojo.pkt', image: 'topology.png' },
  { title: 'Network Lab 2',
    description: 'A second network topology built in Cisco Packet Tracer. Download the file and open it in Packet Tracer.',
    file: 'ROJO_1.pkt', image: '' }, // add a screenshot, for example 'topology2.png' (put it in the public folder)
];

export const education = [
  { years: '4th year', title: 'Bachelor of Science in Information Technology', school: 'Northern Bukidnon State College' },
  { years: '', title: 'Secondary education', school: 'Manolo Fortich National High School' },
  { years: '', title: 'Elementary education', school: 'Manolo Fortich Elementary School' },
];

export interface Certificate { title: string; issuer: string; date: string; image: string }
export const certificates: Certificate[] = [
  { title: 'TechFusion: Bridging Intelligence, Innovation, and Communication', issuer: 'NBSC Institute for Computer Studies', date: 'Dec 10, 2026', image: 'techfusion.jpg' },
  { title: 'Administrative Operations Through Artificial Intelligence', issuer: 'Ethel Programming Computer Programming Services', date: 'Nov 23, 2026', image: 'admin-ai.jpg' },
  { title: 'AI-Powered Content Generation for Web Applications', issuer: 'Ethel Programming Computer Programming Services', date: 'Nov 21, 2026', image: 'ai-content.jpg' },
  { title: 'Microcontroller Programming for Modern Embedded Applications', issuer: 'Ethel Programming Computer Programming Services', date: 'Nov 20, 2026', image: 'microcontroller.jpg' },
  { title: 'Lead Beyond the Title: Strategic Influence and Stakeholder Leadership', issuer: 'MV Consultancy', date: 'Oct 6, 2026', image: 'lead.jpg' },
  { title: 'Data Analytics for Decision-Making', issuer: 'MV Consultancy', date: 'Sep 24, 2026', image: 'data-analytics.jpg' },
  { title: 'Basic Java Programming', issuer: 'Project Tuklas Teknolohiya', date: 'Aug 22, 2026', image: 'java.jpg' },
  { title: 'Smart Media Smart Devices: Exploring Multimedia and IoT', issuer: 'Ethel Programming Computer Programming Services', date: 'Aug 19, 2026', image: 'iot-webinar.jpg' },
];

// Capstone journey photos. Put images in public/journey and list them here. Set show: false to hide one.
export interface Shot { title: string; text: string; image: string; group?: 'present' | 'system'; show?: boolean }
export const journey: Shot[] = [
  { group: 'present', title: 'Presenting AdlaWatt', text: 'Our team with the AdlaWatt cabinet and the mobile app.', image: 'journey/team-1.jpg' },
  { group: 'present', title: 'The team and the app', text: 'Showing the AdlaWatt app on a phone next to the solar cabinet.', image: 'journey/team-2.jpg' },
  { group: 'present', title: 'Showing the app to a user', text: 'Presenting the AdlaWatt app to a user and showing what it can do.', image: 'journey/team-4.jpg' },
  { group: 'system', title: 'The display starts up', text: 'The AdlaWatt welcome screen checks the battery sensor, the saved data, and the temperature sensors.', image: 'journey/sys-boot.jpg' },
  { group: 'system', title: 'The device dashboard', text: 'Solar power and voltage, battery level and voltage, the load, panel and inside temperature, and humidity, with Wi-Fi setup and QR code buttons.', image: 'journey/sys-display.jpg' },
  { group: 'system', title: 'The app: real-time monitoring', text: 'The mobile app shows the solar input, the battery bank, and the AC load output as they happen.', image: 'journey/app-1.jpg' },
  { group: 'system', title: 'The app: electronics advisor', text: 'Check what you can run now, see what is plugged in, and read the advisory guide for each device.', image: 'journey/app-2.jpg' },
  { group: 'present', title: 'Showing the live app', text: 'The team presenting the working system and the app.', image: 'journey/team-3.jpg' },
  { title: 'The control board', text: 'Our ESP32-S3 board with a relay, a DHT22 sensor, a real-time clock, and two INA226 current sensors, wired on a perfboard.', image: 'journey/electronics.jpg' },
  { title: 'Wiring and bench testing', text: 'Testing the display and the connections on the bench. The screen shows the registration step with a QR code for the app.', image: 'journey/bench.jpg' },
  { title: 'The workbench', text: 'Where it all came together: soldering iron, pliers, and wire tools.', image: 'journey/workbench.jpg' },
  { title: 'Inside the power cabinet', text: 'Breakers, a solar charge controller, a 1500W inverter, two batteries, the control board, and the display, all in one cabinet.', image: 'journey/interior.jpg' },
  { title: 'The cabinet, set up outdoors', text: 'The cabinet with its solar panel, ready for testing outside.', image: 'journey/cabinet.jpg' },
  { title: 'The solar panel stand', text: 'The solar panel is mounted on a wheeled stand so the whole unit can be moved.', image: 'journey/cart.jpg' },
  { title: 'The on-device display', text: 'The screen shows the solar voltage and power, the battery level while charging, and the load in watts.', image: 'journey/display.jpg' },
  { title: 'Live data in Supabase', text: 'Readings from the system arriving in the monitoring_history table.', image: 'journey/data.jpg' },
];

// Comment board: paste your Supabase project URL and anon (public) key, and run supabase/comments.sql once.
export const supabase = {
  url: 'https://rogapzpkbnodnhwgersc.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvZ2FwenBrYm5vZG5od2dlcnNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4MzQ2MjUsImV4cCI6MjEwODQxMDYyNX0.FSb8PilCxdOuqRwAn1sh0cMQgagCJg5xvfXgsRRA1BM',
};