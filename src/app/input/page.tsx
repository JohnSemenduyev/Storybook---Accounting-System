"use client";
import React, { useState } from "react";
import Button from "@/components/Button/Button";
import Input from "@/components/Input";
import Layout from "@/components/Layout";
import { FaRegTrashAlt } from "react-icons/fa";
import { GoPlus } from "react-icons/go";

// Assuming you already have a Modal component in your project
import Modal from "@/components/Modal";
import FederalHolidays from "@/components/FederalHoliday";

const InputComp = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  const [holidays, setHolidays] = useState([
    { date: "2025-01-26", name: "Republic Day" },
    { date: "2025-08-15", name: "Independence Day" },
  ]);

  const saveHoliday = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowModal(false);
    }, 1000); // mock save
  };

  return (
    <Layout>
      <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 space-y-2 grid grid-cols-1 xl:grid-cols-2 gap-2">
        <Input name="clientName" placeholder="Client Name*" />
        <Input name="location" placeholder="Client Location*" />
        <Input name="invoiceName" placeholder="Invoice Name*" />
        <Input name="invoiceNo" placeholder="Invoice No*" type="number" />
      </div>

      <Button className="mt-10">Submit</Button>

      {/* Button to open modal */}
      <div className="mt-6">
        <Button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Open Holidays Modal
        </Button>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Add Holiday for ${selectedYear}`}
      >
        <div className="max-h-[60vh] overflow-y-auto space-y-4 pr-2">
          {holidays.map((holiday, i) => (
            <div
              key={i}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center bg-gray-50 p-3 rounded-md border"
            >
              <Input type="date" value={holiday.date} />
              <div className="flex gap-2">
                <Input value={holiday.name} />
                <button
                  type="button"
                  className="text-red-500 hover:text-red-700"
                >
                  <FaRegTrashAlt size={18} />
                </button>
              </div>
            </div>
          ))}

          <Button
            type="button"
            className="flex items-center justify-center text-blue-700 border border-blue-600 bg-blue-50 hover:bg-blue-100"
          >
            <GoPlus size={14} className="mr-1" />
            Add More
          </Button>
        </div>

        <div className="flex justify-end mt-6">
          <Button
            type="button"
            onClick={saveHoliday}
            className="bg-blue-600 text-white hover:bg-blue-700 px-6"
            disabled={!selectedYear || isDisabled || loading}
          >
            {loading ? "Saving..." : "Save & Close"}
          </Button>
        </div>
      </Modal>
      <h2 className="mt-10">Saved Holiday Manager</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {holidays.map((item) => (
          <div key={2025} className="bg-white shadow-md rounded-lg p-4">
            {/* Year Header */}
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-semibold text-blue-800">{2025}</h3>
              <button
                className="text-red-500 hover:text-red-700"
                title="Delete Year"
              >
                <FaRegTrashAlt size={18} />
              </button>
            </div>

            {/* Holiday List */}
            <ul className="space-y-2">
              {holidays.map((holiday) => (
                <li
                  key={holiday.date}
                  className="flex justify-between items-center bg-gray-50 rounded px-2 py-1"
                >
                  <div className="flex items-center gap-2">
                    {/* <CalendarDays size={14} className="text-blue-500" /> */}
                    <div>
                      <p className="text-sm font-medium">{holiday.name}</p>
                      <p className="text-xs text-gray-500">{holiday.date}</p>
                    </div>
                  </div>
                  <button
                    className="text-red-500 hover:text-red-700"
                    title="Delete Holiday"
                  >
                    <FaRegTrashAlt size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <FederalHolidays />
    </Layout>
  );
};

export default InputComp;
