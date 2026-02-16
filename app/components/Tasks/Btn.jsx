import { Button } from "@mui/material";

export default function Btn({
  disabled = false,
  onClick,
  sx = {
    borderColor: "#f3f2f2",
    backgroundColor: "#1d1d1d",
    transition: "0.3s",
    ":hover": {
      color: "#9c1a1a",
    },
  },
  variant,
  children,
}) {
  return (
    <Button disabled={disabled} onClick={onClick} sx={sx} variant={variant}>
      {children}
    </Button>
  );
}
