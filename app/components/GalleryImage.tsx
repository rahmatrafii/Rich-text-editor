"use client";
import React from "react";
import { BiCheck, BiSolidTrash } from "react-icons/bi";

interface Props {
  src: string;
  onDeleteClick?(): void;
  onSelectClick?(): void;
}

const GalleryImage = ({ src, onDeleteClick, onSelectClick }: Props) => {
  return (
    <div className="group relative w-full aspect-square overflow-hidden rounded-md">
      <img src={src} alt={src} className="w-full h-full object-cover " />

      <div className="hidden  group-hover:flex absolute left-0 bottom-0 right-0">
        <button
          className="bg-red-500 text-white flex-1 flex  items-center justify-center p-1"
          onClick={onDeleteClick}
        >
          <BiSolidTrash />
        </button>
        <button
          className="bg-green-500 text-white flex-1 flex  items-center justify-center p-1"
          onClick={onSelectClick}
        >
          <BiCheck />
        </button>
      </div>
    </div>
  );
};

export default GalleryImage;
