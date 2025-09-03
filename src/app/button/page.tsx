import Button from "@/components/Button/Button";
import Layout from "@/components/Layout";
import PaginationDummy from "@/components/Pagination";
import React from "react";
import {
  FaFileExport,
  FaFilePdf,
  FaRegEdit,
  FaRegTrashAlt,
} from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { IoMdMail } from "react-icons/io";
import { MdPlusOne } from "react-icons/md";

const ButtonComp = () => {
  return (
    <Layout>
      <h2 className="font-bold text-xl">Normal Button</h2>

      <div className="flex flex-col lg:flex-row gap-4 mt-4">
        <Button variant="primary" className="w-40">
          Click Me
        </Button>
        <Button variant="outline" className="w-40">
          Click Me
        </Button>
        <Button
          type="button"
          className="flex items-center w-auto px-3 py-1 text-sm border border-blue-600 bg-transparent text-blue-600 hover:bg-blue-50 "
        >
          <GoPlus size={14} /> Add Post
        </Button>
      </div>

      <div className="flex flex-col mt-10 gap-4">
        <h2 className="font-bold text-xl">Actions Button</h2>
        <div className="flex items-center gap-4">
          <FiEye size={20} />
          <FaFileExport className="cursor-pointer" size={19} />
          <IoMdMail size={20} className="cursor-pointer" />

          <FaFilePdf
            size={17}
            className="cursor-pointer"
            title="Download PDF"
          />

          <FaRegEdit size={17} className="cursor-pointer" color="blue" />

          <FaRegTrashAlt
            size={18}
            className="cursor-pointer text-red-500 hover:text-red-700"
          />
        </div>
        <h2 className="font-bold text-xl mt-10">Pagination</h2>
        <PaginationDummy />
      </div>
    </Layout>
  );
};

export default ButtonComp;
