"use client";
import React, { useState } from "react";
import { BiLink } from "react-icons/bi";
import ToolButton from "./ToolButton";

type Props = {
  onSubmit(link: string): void;
};

const LinkForm = ({ onSubmit }: Props) => {
  const [showForm, setShowForm] = useState(false);
  const [link, setLink] = useState("");
  return (
    <div className="inline ml-2 mr-1">
      <ToolButton onClick={() => setShowForm(true)}>
        <BiLink />
      </ToolButton>
      {showForm && (
        <div className="absolute top-14 left-0 z-50 ring-1 ring-black p-2 rounded flex items-center shadow-md bg-white">
          <input
            value={link}
            onChange={(value) => setLink(value.target.value)}
            onBlur={() => setShowForm(false)}
            placeholder="https://url.com"
            type="text"
            className="mr-2 focus:outline-none"
          />
          <button
            onClick={() => {
              setLink("");
              setShowForm(false);
            }}
            onMouseDown={() => {
              onSubmit(link);
            }}
            className="bg-black text-white px-2 rounded"
          >
            Ok
          </button>
        </div>
      )}
    </div>
  );
};

export default LinkForm;
