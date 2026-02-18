import { ThemeContext } from "@/app/ThemeContext";
import { Button } from "@mui/material";
import { useContext } from "react";

export default function Btn({
  disabled = false,
  onClick,
  sx = {
    // borderColor: "#f3f2f2",
    // backgroundColor: "#1d1d1d",
    transition: "0.3s",
    ":hover": {
      color: "#9c1a1a",
    },
  },
  variant,
  children,
}) {
  const theme = useContext(ThemeContext);
  const className = "btn-" + theme;
  return (
    <Button
      className={className}
      disabled={disabled}
      onClick={onClick}
      sx={sx}
      variant={variant}
    >
      {children}
    </Button>
  );
}
