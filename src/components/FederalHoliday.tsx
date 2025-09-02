import React, { useState } from "react";
import Button from "@/components/Button/Button";
import Layout from "@/components/Layout";
import Modal from "@/components/Modal";
import { FaCalendarAlt } from "react-icons/fa";

type HolidayType = {
  date: string;
  name: string;
};

const FederalHolidays = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<HolidayType[]>([]);

  // 📌 Dummy holiday data for current year
  const currentYearHolidays = {
    year: 2025,
    holidays: [
      { date: "2025-01-01", name: "New Year’s Day" },
      { date: "2025-01-26", name: "Republic Day" },
      { date: "2025-08-15", name: "Independence Day" },

      { date: "2025-12-25", name: "Christmas Day" },
    ],
  };

  // Toggle holiday selection
  const toggleSelection = (holiday: HolidayType) => {
    setSelected((prev) =>
      prev.some((h) => h.date === holiday.date)
        ? prev.filter((h) => h.date !== holiday.date)
        : [...prev, holiday]
    );
  };

  // Mock save handler
  const handleSave = () => {
    console.log("Saved holidays:", selected);
    setIsOpen(false);
  };

  return (
    <div className="mt-10">
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white hover:bg-blue-700"
      >
        Select Federal Holidays
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Select Federal Holidays"
      >
        <div className="max-h-[400px] overflow-y-auto space-y-2 pr-1">
          {currentYearHolidays?.holidays?.map((holiday, idx) => {
            const isChecked = selected.some((h) => h.date === holiday.date);

            return (
              <div
                key={idx}
                className="flex justify-between items-center p-3 rounded-lg border border-gray-100 bg-white hover:shadow-sm transition"
              >
                <label className="flex items-center gap-3 cursor-pointer w-full">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleSelection(holiday)}
                    className="accent-blue-600 w-4 h-4"
                  />
                  <div className="flex items-center gap-3 w-full">
                    <FaCalendarAlt size={18} className="text-blue-600" />
                    <div className="leading-tight w-full">
                      <p className="text-sm font-medium text-gray-800">
                        {holiday?.name}
                      </p>
                      <p className="text-xs text-gray-500">{holiday?.date}</p>
                    </div>
                  </div>
                </label>
              </div>
            );
          })}

          {currentYearHolidays?.holidays?.length === 0 && (
            <p className="text-sm text-gray-500 text-center mt-4">
              No holidays available for the current year.
            </p>
          )}
        </div>

        <div className="pt-4 flex justify-end">
          <Button
            className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm rounded-md"
            onClick={handleSave}
            disabled={selected.length === 0}
          >
            Save Selected
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default FederalHolidays;
