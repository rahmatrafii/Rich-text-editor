"use client";
import React, { useEffect, useState } from "react";
import { BiLink, BiUnlink } from "react-icons/bi";
import ToolButton from "./ToolButton";

type Props = {
  initialState: string;
  onSubmit(link: string): void;
};

const LinkEditForm = ({ onSubmit, initialState }: Props) => {
  const [showForm, setShowForm] = useState(false);
  const [link, setLink] = useState("");

  useEffect(() => {
    if (initialState) setLink(initialState);
  }, [initialState]);
  return (
    <div className="inline ml-2 mr-1">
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
            setShowForm(false);
          }}
          onMouseDown={() => {
            onSubmit(link);
          }}
          className="bg-black text-white px-2 rounded mr-2"
        >
          Ok
        </button>
        <button
          onClick={() => {
            setLink("");
            setShowForm(false);
          }}
          onMouseDown={() => {
            onSubmit("");
          }}
          className="bg-black text-white px-2 rounded h-full"
        >
          <BiUnlink />
        </button>
      </div>
    </div>
  );
};

export default LinkEditForm;
