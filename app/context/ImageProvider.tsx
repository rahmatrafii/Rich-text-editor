"use client";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { readAllImages } from "../actions";

type Props = {
  children: ReactNode;
};

type InitialImageContext = {
  images: string[];
  updateImages(images: string[]): void;
  deleteImages(src: string): void;
};

const Context = createContext<InitialImageContext | null>(null);

const ImageProvider = ({ children }: Props) => {
  const [images, setImages] = useState<string[]>([]);

  const updateImages = (data: string[]) => {
    setImages([...data, ...images]);
  };

  const deleteImages = (src: string) => {
    setImages((old) => old.filter((img) => img !== src));
  };

  useEffect(() => {
    readAllImages().then(setImages);
  }, []);
  return (
    <Context.Provider value={{ images, updateImages, deleteImages }}>
      {children}
    </Context.Provider>
  );
};

export const useImages = () => useContext(Context);

export default ImageProvider;
