import { CircularProgress } from "@mui/material";
import { COLORS } from "@/styles/colors";

interface SpinnerProps {
  color?: string;
  size?: number;
}

export default function Spinner({ color = COLORS.white, size = 20 }: SpinnerProps) {
  return <CircularProgress size={size} thickness={5} sx={{ color }} aria-label="Carregando" />;
}
