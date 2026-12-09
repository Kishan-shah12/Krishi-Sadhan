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

import React, { useState, useEffect } from "react";
import "./AddProduct.css";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file

import { DateRangePicker } from "react-date-range";
import { createEquipment, getBrands, getEquips } from "../../api/equipments";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const DEFAULT_BRANDS = [
  { id: "Mahindra", name: "Mahindra" },
  { id: "John Deere", name: "John Deere" },
  { id: "CLAAS India", name: "CLAAS India" },
  { id: "Sonalika", name: "Sonalika" },
  { id: "Swaraj", name: "Swaraj" },
  { id: "Kubota", name: "Kubota" },
  { id: "Escorts", name: "Escorts" },
];

const DEFAULT_EQUIPMENT_TYPES = [
  "Tractor",
  "Harvester",
  "Rotavator",
  "Seeder",
  "Power Tiller",
  "Cultivator",
  "Sprayer",
  "Thresher",
];

const AddProduct = () => {
  const [visible, setVisible] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [equipments, setEquipments] = useState([]);
  const [brands, setBrands] = useState(DEFAULT_BRANDS);
  const [isCustomManufacturer, setIsCustomManufacturer] = useState(false);
  const [customManufacturer, setCustomManufacturer] = useState("");
  const [isCustomEquipmentType, setIsCustomEquipmentType] = useState(false);
  const [customEquipmentType, setCustomEquipmentType] = useState("");
  const [endDate, setEndDate] = useState(new Date());
  const navigate = useNavigate();
  const [data, setData] = useState({
    owner: 54,
    manufacturer: "",
    title: "",
    description: "",
    equipment_type: "",
    available_start_time: new Date().toISOString().slice(0, 10),
    available_end_time: new Date().toISOString().slice(0, 10),
    equipment_location: "",
    daily_rental: 0,
    hourly_rental: 0,
    manufacturing_year: 0,
    model: "",
    condition: "",
    horsepower: 0,
    width: 0,
    height: 0,
  });

    useEffect(() => {
        if(!Cookies.get('access-token')) {
            navigate('/');
        }
    }, []);
  

  useEffect(() => {
    const getEquipment = async () => {
      const res = await getEquips();
      if (res?.data) setEquipments(res.data);
    };
    const getBrand = async () => {
      const res = await getBrands();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        setBrands(res.data);
      }
    };
    getEquipment();
    getBrand();
  }, []);

  const handleCreateEquipment = async (e) => {
    e.preventDefault();
    const res = await createEquipment(data);
    if (res?.data?.success || (Array.isArray(res?.data) && res.data.length > 0)) {
      alert(res?.data?.message || "Equipment added successfully!");
      navigate("/Dashboard");
    }
    console.log(data);
    console.log(res);
  };

  const handleSelect = (ranges) => {
    setStartDate(ranges.selection.startDate);
    setEndDate(ranges.selection.endDate);
  };
  const selectionRange = {
    startDate: startDate,
    endDate: endDate,
    key: "selection",
  };

  return (
    <div>
      <div className="my-10 max-w-6xl mx-auto">
        <div className="border-l-2 border-green-600 pl-6">
          <h1 className="text-2xl font-semibold text-gray-700">
            Describe Your Equipment
          </h1>
          <p className="text-md font-semibold mt-2 text-gray-500">
            Provide key details of your equipment to Sell Or Rent Out
          </p>
        </div>

        <form
          onSubmit={handleCreateEquipment}
          className="w-full mt-12 max-w-8xl"
        >
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Title*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.title}
                onChange={(e) => {
                  setData({ ...data, title: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border flex flex-col p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Manufacturer*
              </label>
              <select
                value={isCustomManufacturer ? "__other__" : data.manufacturer}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "__other__") {
                    setIsCustomManufacturer(true);
                    setData({ ...data, manufacturer: customManufacturer });
                  } else {
                    setIsCustomManufacturer(false);
                    setData({ ...data, manufacturer: val });
                  }
                }}
                className="w-1/2 border rounded py-2 px-2 text-gray-700"
              >
                <option value="" disabled>
                  Choose Brand
                </option>
                {brands.map((item, i) => {
                  return (
                    <option key={i} value={item.name || item.id}>
                      {item.name}
                    </option>
                  );
                })}
                <option value="__other__">Other (Write manually)</option>
              </select>
              {isCustomManufacturer && (
                <input
                  type="text"
                  placeholder="Enter Manufacturer Name*"
                  value={customManufacturer}
                  onChange={(e) => {
                    setCustomManufacturer(e.target.value);
                    setData({ ...data, manufacturer: e.target.value });
                  }}
                  required
                  className="mt-2 appearance-none block w-1/2 border rounded py-2 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                />
              )}
            </div>
            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Description*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.description}
                onChange={(e) => {
                  setData({ ...data, description: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Daily Rental*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.daily_rental}
                onChange={(e) => {
                  setData({ ...data, daily_rental: e.target.value });
                }}
              />
            </div>
            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Hourly Rental*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.hourly_rental}
                onChange={(e) => {
                  setData({ ...data, hourly_rental: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2 flex flex-col">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Equipment Type*
              </label>
              <select
                value={isCustomEquipmentType ? "__other__" : data.equipment_type}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "__other__") {
                    setIsCustomEquipmentType(true);
                    setData({ ...data, equipment_type: customEquipmentType });
                  } else {
                    setIsCustomEquipmentType(false);
                    setData({ ...data, equipment_type: val });
                  }
                }}
                className="w-1/2 border rounded py-2 px-2 text-gray-700"
              >
                <option value="" disabled>
                  Choose Equipment Type
                </option>
                {DEFAULT_EQUIPMENT_TYPES.map((type, i) => (
                  <option key={`default-${i}`} value={type}>
                    {type}
                  </option>
                ))}
                {equipments?.map((item, i) => (
                  <option key={i} value={item.title || item.id}>
                    {item.title}
                  </option>
                ))}
                <option value="__other__">Other (Write manually)</option>
              </select>
              {isCustomEquipmentType && (
                <input
                  type="text"
                  placeholder="Enter Equipment Type*"
                  value={customEquipmentType}
                  onChange={(e) => {
                    setCustomEquipmentType(e.target.value);
                    setData({ ...data, equipment_type: e.target.value });
                  }}
                  required
                  className="mt-2 appearance-none block w-1/2 border rounded py-2 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                />
              )}
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Manufacturing Year*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.manufacturing_year}
                onChange={(e) => {
                  setData({ ...data, manufacturing_year: e.target.value });
                }}
              />
            </div>
            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Model*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.model}
                onChange={(e) => {
                  setData({ ...data, model: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Condition*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.condition}
                onChange={(e) => {
                  setData({ ...data, condition: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Equipment Location*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.equipment_location}
                onChange={(e) => {
                  setData({ ...data, equipment_location: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                HorsePower*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.horsepower}
                onChange={(e) => {
                  setData({ ...data, horsepower: e.target.value });
                }}
              />
            </div>

            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Height*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.height}
                onChange={(e) => {
                  setData({ ...data, height: e.target.value });
                }}
              />
            </div>
            <div className="w-1/2 md:w-1/2 px-3 border p-2">
              <label
                for="exampleInputEmail1"
                className="form-label w-1/2 text-sm font-bold text-gray-500 inline-block pl-2 mb-2"
              >
                Width*
              </label>
              <input
                className="appearance-none block w-1/2 rounded py-3 px-2 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                placeholder="abc@gmail.com"
                value={data.width}
                onChange={(e) => {
                  setData({ ...data, width: e.target.value });
                }}
              />
            </div>

            <div className="w-full md:w-1/2 px-3 mb-6 border p-2 md:mb-0">
              <label
                for="exampleInputEmail1"
                className="form-label text-lg bg-gray-200 hover:bg-gray-300 font-bold text-gray-500 inline-block pl-2 mb-2"
                onClick={() => setVisible(true)}
              >
                Select Date Range
              </label>
              {visible ? (
                <DateRangePicker
                  style={{ height: "300px", width: "280px" }}
                  ranges={[selectionRange]}
                  minDate={new Date()}
                  rangeColors={["#68AC5D"]}
                  onChange={handleSelect}
                />
              ) : (
                <div></div>
              )}
            </div>
          </div>
          <button
            type="submit"
            className="mt-32 bg-darkgreen ml-8 hover:bg-green-700 text-white font-bold py-2 px-8 rounded-full mx-auto"
          >
            Add Equipment
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
