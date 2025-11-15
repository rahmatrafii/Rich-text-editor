"use client";
import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import { FileUploader } from "react-drag-drop-files";
import { IoCloudUploadOutline } from "react-icons/io5";
import Image from "next/image";
import GalleryImage from "../GalleryImage";
import { removeImage, uploadFile } from "@/app/actions";
import { useImages } from "@/app/context/ImageProvider";

type Props = {
  visible: boolean;
  onClose(state: boolean): void;
  onSelect(src: string): void;
};

const ImageGalery = ({ onClose, onSelect, visible }: Props) => {
  const [isUploading, setIsUploading] = useState(false);
  const image = useImages();
  const images = image?.images;
  const updateImages = image?.updateImages;
  const deleteImages = image?.deleteImages;

  const handleClose = () => {
    onClose(!visible);
  };

  const handleSelection = (image: string) => {
    image && onSelect(image);
    handleClose();
  };
  if (!visible) return null;
  return (
    <div
      tabIndex={-1}
      onKeyDown={({ key }) => {
        if (key === "Escape") handleClose();
      }}
      className="fixed inset-0 bg-black z-50 bg-opacity-40 backdrop-blur-sm flex items-center justify-center"
    >
      <div className="relative md:w-[760px] w-[80%] h-[80%] rounded-md overflow-y-auto  bg-white p-5 ">
        <div className="absolute right-3 top-3 p-2 z-50">
          <button onClick={handleClose}>
            <MdClose size={24} />
          </button>
        </div>
        <FileUploader
          handleChange={async (file: File) => {
            setIsUploading(true);
            try {
              const formData = new FormData();
              formData.append("file", file);
              const res = await uploadFile(formData);
              if (res && updateImages) {
                updateImages([res.secure_url]);
              }
              console.log(res);
            } catch (error) {
              console.log(error);
            }
            setIsUploading(false);
          }}
          name="file"
          types={["png", "jpg", "jpeg", "webp"]}
        >
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50   hover:bg-gray-100  "
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <IoCloudUploadOutline size={30} className="text-slate-500" />
                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Image File
                </p>
              </div>
              <input id="dropzone-file" type="file" className="hidden" />
            </label>
          </div>
        </FileUploader>

        {!images?.length ? (
          <p className="p-3 text-center text-2xl font-semibold opacity-45">
            No Image to render...
          </p>
        ) : null}

        <div className="grid md:grid-cols-4 gap-4 grid-cols-2 mt-5">
          {isUploading && (
            <div className="w-full aspect-square rounded animate-pulse bg-gray-300"></div>
          )}
          {images?.map((item) => {
            return (
              <GalleryImage
                key={item}
                onSelectClick={() => handleSelection(item)}
                src={item}
                onDeleteClick={async () => {
                  if (confirm("Are you sure you want to delete")) {
                    const id = item
                      .split("/")
                      .slice(-2)
                      .join("/")
                      .split(".")[0];
                    await removeImage(id);
                    if (deleteImages) {
                      deleteImages(item);
                    }
                  }
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ImageGalery;
