import React from "react";
import {
  BiAlignLeft,
  BiAlignMiddle,
  BiAlignRight,
  BiBold,
  BiCodeAlt,
  BiCodeCurly,
  BiImageAlt,
  BiItalic,
  BiListOl,
  BiListUl,
  BiStrikethrough,
  BiUnderline,
} from "react-icons/bi";
import ToolButton from "./ToolButton";
import { BubbleMenu, ChainedCommands, Editor } from "@tiptap/react";
import TextAlign from "@tiptap/extension-text-align";
import LinkForm from "./LinkForm";
import LinkEditForm from "./LinkEditForm";

interface Props {
  editor: Editor | null;
  onImageSelection?(): void;
}
const Tools = ({ editor, onImageSelection }: Props) => {
  const tools = [
    {
      task: "bold",
      icon: <BiBold size={20} />,
    },
    {
      task: "italic",
      icon: <BiItalic size={20} />,
    },
    {
      task: "underline",
      icon: <BiUnderline size={20} />,
    },
    {
      task: "strike",
      icon: <BiStrikethrough size={20} />,
    },
    {
      task: "code",
      icon: <BiCodeAlt size={20} />,
    },
    {
      task: "codeblock",
      icon: <BiCodeCurly size={20} />,
    },
    {
      task: "left",
      icon: <BiAlignLeft size={20} />,
    },
    {
      task: "center",
      icon: <BiAlignMiddle size={20} />,
    },
    {
      task: "right",
      icon: <BiAlignRight size={20} />,
    },
    {
      task: "image",
      icon: <BiImageAlt size={20} />,
    },
    {
      task: "orderlist",
      icon: <BiListOl size={20} />,
    },
    {
      task: "bulletlist",
      icon: <BiListUl size={20} />,
    },
  ] as const;

  const headingOptions = [
    { task: "p", value: "Paragraph" },
    { task: "h1", value: "Heading 1" },
    { task: "h2", value: "Heading 2" },
    { task: "h3", value: "Heading 3" },
  ] as const;

  type taskType = (typeof tools)[number]["task"];
  type HeadingType = (typeof headingOptions)[number]["task"];

  const chainMethods = (
    editor: Editor | null,
    command: (chain: ChainedCommands) => ChainedCommands
  ) => {
    if (!editor) return;

    command(editor.chain().focus()).run();
  };

  const handleClick = (task: taskType) => {
    switch (task) {
      case "bold":
        return chainMethods(editor, (chain) => chain.toggleBold());
      case "italic":
        return chainMethods(editor, (chain) => chain.toggleItalic());
      case "underline":
        return chainMethods(editor, (chain) => chain.toggleUnderline());
      case "strike":
        return chainMethods(editor, (chain) => chain.toggleStrike());
      case "code":
        return chainMethods(editor, (chain) => chain.toggleCode());
      case "codeblock":
        return chainMethods(editor, (chain) => chain.toggleCodeBlock());
      case "orderlist":
        return chainMethods(editor, (chain) => chain.toggleOrderedList());
      case "bulletlist":
        return chainMethods(editor, (chain) => chain.toggleBulletList());
      case "left":
        return chainMethods(editor, (chain) => chain.setTextAlign("left"));
      case "center":
        return chainMethods(editor, (chain) => chain.setTextAlign("center"));
      case "right":
        return chainMethods(editor, (chain) => chain.setTextAlign("right"));
      case "image":
        return onImageSelection && onImageSelection();
    }
  };

  const handleHeadingSelection: React.ChangeEventHandler<HTMLSelectElement> = ({
    target,
  }) => {
    const { value } = target as { value: HeadingType };

    switch (value) {
      case "p":
        return chainMethods(editor, (chain) => chain.setParagraph());
      case "h1":
        return chainMethods(editor, (chain) =>
          chain.toggleHeading({ level: 1 })
        );
      case "h2":
        return chainMethods(editor, (chain) =>
          chain.toggleHeading({ level: 2 })
        );
      case "h3":
        return chainMethods(editor, (chain) =>
          chain.toggleHeading({ level: 3 })
        );
    }
  };
  const getSelectedHeading = (): HeadingType => {
    let result: HeadingType = "p";

    if (editor?.isActive("heading", { level: 1 })) result = "h1";
    if (editor?.isActive("heading", { level: 2 })) result = "h2";
    if (editor?.isActive("heading", { level: 3 })) result = "h3";

    return result;
  };

  const handleLinkSubmission = (href: string) => {
    // editor?.commands.setLink({ href, target: target ? "_blank" : "" });
    if (href === "") {
      editor?.chain().focus().extendMarkRange("link").unsetLink().run();

      return;
    }

    // update link
    editor
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: href })
      .run();
  };

  const getInitialLink = () => {
    const attributes = editor?.getAttributes("link");
    if (attributes) return attributes.href;
  };
  return (
    <div>
      <select
        value={getSelectedHeading()}
        onChange={handleHeadingSelection}
        name=""
        className="p-2 cursor-pointer"
        id=""
      >
        {headingOptions.map((item) => {
          return (
            <option
              className="cursor-pointer"
              key={item.task}
              value={item.task}
            >
              {item.value}
            </option>
          );
        })}
      </select>
      <LinkForm onSubmit={handleLinkSubmission} />
      <BubbleMenu
        editor={editor}
        shouldShow={({ editor }) => editor.isActive("link")}
      >
        <LinkEditForm
          initialState={getInitialLink()}
          onSubmit={handleLinkSubmission}
        />
      </BubbleMenu>
      {tools.map(({ icon, task }) => {
        return (
          <ToolButton
            onClick={() => handleClick(task)}
            key={task}
            active={
              editor?.isActive(task) || editor?.isActive({ textAlign: task })
            }
          >
            {icon}
          </ToolButton>
        );
      })}
    </div>
  );
};

export default Tools;
