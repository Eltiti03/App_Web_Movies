import React from "react";

interface Props {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function Button({ text, type = "button", onClick }: Props) {
  return (
    <div className="d-grid gap-2 d-md-block">
      <button className="btn-custom" type={type} onClick={onClick}>
        {text}
      </button>
    </div>
  );
}

export default Button;
