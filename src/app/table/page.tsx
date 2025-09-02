import Layout from "@/components/Layout";
import Table from "@/components/Table";
import React from "react";
import { FaRegEdit, FaRegTrashAlt } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
const columns: any = [
  {
    id: "clientName",
    header: "Client Name",
    accessor: "clientName",
    render: (value: any) => value,
  },
  {
    id: "clientLocation",
    header: "Client Location",
    accessor: "clientLocation",
    render: (value: any) => value,
  },
  {
    id: "invoiceName",
    header: "Invoice Name",
    accessor: "invoiceName",
    render: (value: any) => value,
  },
];
const data = [
  {
    clientName: "ABC Corp",
    invoiceName: "Invoice #1001",
    clientLocation: "New York",
  },
  {
    clientName: "XYZ Ltd",
    invoiceName: "Invoice #1002",
    clientLocation: "California",
  },
  {
    clientName: "PQR Inc",
    invoiceName: "Invoice #1003",
    clientLocation: "Texas",
  },
];
const TablePage = () => {
  return (
    <Layout>
      <h2 className="font-bold text-lg mb-4">Table</h2>

      <div className="flex justify-between items-center mb-4">
        <div className="text-sm text-gray-500">Showing {data.length} items</div>
      </div>
      <Table
        data={data}
        columns={columns}
        actions={(row: any, index) => (
          <div className="flex items-center gap-4">
            <FiEye size={17} />
            <FaRegEdit size={17} className="cursor-pointer" color="blue" />
            <FaRegTrashAlt
              size={17}
              className="cursor-pointer text-red-500 hover:text-red-700"
            />
          </div>
        )}
        selectable={{
          active: true,
        }}
      />
    </Layout>
  );
};
export default TablePage;
