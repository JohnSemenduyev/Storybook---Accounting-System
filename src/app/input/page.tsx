import Button from "@/components/Button/Button";
import Input from "@/components/Input";
import Layout from "@/components/Layout";
import React from "react";

const InputComp = () => {
  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Input name="clientName" placeholder="Client Name*" />
        <Input name="location" placeholder="Client Location*" />
        <Input name="location" placeholder="Invoice Name*" />{" "}
        <Input name="location" placeholder="Invoice No*" type="number" />
      </div>

      <Button className="mt-10">Submit</Button>
    </Layout>
  );
};

export default InputComp;
