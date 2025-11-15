"use client";
import React, { useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKid from "@tiptap/starter-kit";
import Tools from "./Tools";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import ImageGalery from "./ImageGalery";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
type Props = {};

const extensions = [
  StarterKid,
  Underline,
  Link.configure({
    openOnClick: false,
    autolink: true,
    linkOnPaste: true,

    HTMLAttributes: {
      target: "",
    },
  }),
  Image.configure({
    inline: false,
    HTMLAttributes: {
      class: "w-[80%] mx-auto",
    },
  }),
  TextAlign.configure({
    types: ["paragraph"],
  }),
  Placeholder.configure({
    placeholder: "Write Something...",
  }),
];

const RichEditor = (props: Props) => {
  const [showImageGallery, setShowImageGallery] = useState(false);
  const editor = useEditor({
    extensions,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl outline-none",
      },
    },
    content: ``,
  });

  const onImageSelect = (image: string) => {
    editor
      ?.chain()
      .focus()
      .setImage({ src: image, alt: "this is an image" })
      .run();
  };
  return (
    <>
      <div className="min-h-screen flex flex-col space-y-6 border-[1px] rounded-[10px] px-6 shadow-lg">
        <div className="sticky top-0 bg-white z-50 py-2 ">
          <Tools
            editor={editor}
            onImageSelection={() => setShowImageGallery(true)}
          />
        </div>

        <div className="flex-1 w-full">
          <EditorContent editor={editor} className="h-full  " />
        </div>

        <div className="p-4 text-right ">
          <button
            onClick={() => {
              console.log(editor?.getHTML());
            }}
            className="p-2 text-white bg-black rounded-md"
          >
            Create New Post
          </button>
        </div>
      </div>
      <ImageGalery
        onSelect={onImageSelect}
        visible={showImageGallery}
        onClose={setShowImageGallery}
      />
    </>
  );
};

export default RichEditor;
