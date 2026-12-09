/**
 * ==============================================================================
 * Copyright (c) 2026 Kishan Sah. All Rights Reserved.
 *
 * PROPRIETARY & CONFIDENTIAL NOTICE:
 * This software, source code, and associated documentation are the proprietary
 * property of Kishan Sah. Unauthorized copying, distribution, modification,
 * reproduction, or reverse engineering of this project via any medium is
 * strictly prohibited without explicit prior written permission from Kishan Sah.
 *
 * Founder & Author: Kishan Sah
 * LinkedIn: https://www.linkedin.com/in/kishan-sah-b97a73315/
 * ==============================================================================
 */

import item1 from "../img/item1.png";
import item2 from "../img/item2.png";
import home1 from "../img/home1.webp";
import slider2 from "../img/slider2.webp";
import slider3 from "../img/Slider3.webp";

export const DEMO_EQUIPMENTS = [
  {
    id: 101,
    title: "Mahindra 575 DI Tractor",
    manufacturer: "Mahindra",
    equipment_type: "Tractor",
    description:
      "45 HP heavy-duty agricultural tractor ideal for ploughing, tilling, and haulage across all soil types.",
    daily_rental: 1800,
    hourly_rental: 350,
    equipment_location: "Noida, Uttar Pradesh (201301)",
    manufacturing_year: "2022",
    model: "575 DI XP Plus",
    condition: "Excellent",
    horsepower: "47 HP",
    width: "1850 mm",
    height: "2100 mm",
    available_start_time: "06:00",
    available_end_time: "20:00",
    image: item1,
    image_1: item1,
    image_2: item2,
    image_3: home1,
  },
  {
    id: 102,
    title: "John Deere 5050D",
    manufacturer: "John Deere",
    equipment_type: "Tractor",
    description:
      "50 HP fuel-efficient tractor with dual-clutch transmission, ideal for rotavator and cultivator operations.",
    daily_rental: 2200,
    hourly_rental: 420,
    equipment_location: "Karnal, Haryana (132001)",
    manufacturing_year: "2023",
    model: "5050D GearPro",
    condition: "Like New",
    horsepower: "50 HP",
    width: "1900 mm",
    height: "2150 mm",
    available_start_time: "05:30",
    available_end_time: "19:30",
    image: item2,
    image_1: item2,
    image_2: item1,
    image_3: slider2,
  },
  {
    id: 103,
    title: "CLAAS Crop Tiger Harvester",
    manufacturer: "CLAAS India",
    equipment_type: "Harvester",
    description:
      "Multi-crop combine harvester suitable for wheat, paddy, soybean, and pulses with minimal grain loss.",
    daily_rental: 5500,
    hourly_rental: 950,
    equipment_location: "Ludhiana, Punjab (141001)",
    manufacturing_year: "2021",
    model: "Crop Tiger 30 Terra Trac",
    condition: "Good",
    horsepower: "75 HP",
    width: "2600 mm",
    height: "2900 mm",
    available_start_time: "06:00",
    available_end_time: "21:00",
    image: home1,
    image_1: home1,
    image_2: slider2,
    image_3: slider3,
  },
  {
    id: 104,
    title: "Shaktiman Rotavator 6ft",
    manufacturer: "Mahindra",
    equipment_type: "Rotavator",
    description:
      "6-feet heavy-duty rotary tiller for rapid seedbed preparation and crop residue mixing.",
    daily_rental: 1100,
    hourly_rental: 220,
    equipment_location: "Indore, Madhya Pradesh (452001)",
    manufacturing_year: "2023",
    model: "Champion Plus 6ft",
    condition: "Excellent",
    horsepower: "40+ HP Required",
    width: "1830 mm",
    height: "1050 mm",
    available_start_time: "06:00",
    available_end_time: "19:00",
    image: slider2,
    image_1: slider2,
    image_2: item1,
    image_3: item2,
  },
  {
    id: 105,
    title: "Sonalika Seed Drill 11-Tyne",
    manufacturer: "John Deere",
    equipment_type: "Seeder",
    description:
      "Precision zero-till seed and fertilizer drill ensuring uniform row spacing and germination.",
    daily_rental: 950,
    hourly_rental: 180,
    equipment_location: "Patna, Bihar (800001)",
    manufacturing_year: "2022",
    model: "SD-11 Pro",
    condition: "Good",
    horsepower: "35+ HP Required",
    width: "2100 mm",
    height: "1200 mm",
    available_start_time: "06:00",
    available_end_time: "18:30",
    image: slider3,
    image_1: slider3,
    image_2: home1,
    image_3: item2,
  },
  {
    id: 106,
    title: "Kubota Power Tiller 15HP",
    manufacturer: "CLAAS India",
    equipment_type: "Power Tiller",
    description:
      "Compact 15 HP walking tractor ideal for small terraced farms, orchards, and vegetable beds.",
    daily_rental: 850,
    hourly_rental: 160,
    equipment_location: "Nashik, Maharashtra (422001)",
    manufacturing_year: "2023",
    model: "PEM140DI",
    condition: "Excellent",
    horsepower: "15 HP",
    width: "900 mm",
    height: "1100 mm",
    available_start_time: "06:00",
    available_end_time: "19:00",
    image: item1,
    image_1: item1,
    image_2: slider2,
    image_3: home1,
  },
];
