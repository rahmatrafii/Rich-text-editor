import React, { ReactNode } from "react";
import clsx from "clsx";
interface Props {
  children: ReactNode;
  active?: boolean;
  onClick?(): void;
}

const ToolButton = ({ children, onClick, active }: Props) => {
  return (
    <button
      className={clsx("p-2", active ? "text-white bg-black" : "text-black")}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default ToolButton;
