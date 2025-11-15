import React from "react";
import RichEditor from "./components/rich-editor";

type Props = {};

const Home = (props: Props) => {
  return (
    <div className="max-w-3xl mx-auto p-5">
      <RichEditor />
    </div>
  );
};

export default Home;
