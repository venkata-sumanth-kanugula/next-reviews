import React, { FC, ReactNode } from "react";

const HeadingComponent: FC<{ children: ReactNode | string }> = (props) => {
  return (
    <h1 className="font=bold font-orbitron pb-3 text-2xl">{props.children}</h1>
  );
};

export default HeadingComponent;
