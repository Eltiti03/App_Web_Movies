import React from "react";

interface IconButtonProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  icon: string;
  alt?: string;
  onClick?: () => void;
  size?: number;
  position?: "fixed" | "absolute" | "static";
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon,
  alt = "icon",
  onClick,
  size = 32,
  position = "static",
  top,
  left,
  right,
  bottom,
  style,
  ...rest
}) => {
  return (
    <img
      src={icon}
      alt={alt}
      onClick={onClick}
      style={{
        width: size,
        height: size,
        cursor: "pointer",
        position,
        top,
        left,
        right,
        bottom,
        zIndex: 1000,
        ...style, // 👈 mezcla estilos adicionales
      }}
      {...rest}
    />
  );
};

export default IconButton;
