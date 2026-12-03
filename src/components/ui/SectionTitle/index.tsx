import { Box, Typography } from "@mui/material";
import { COLORS } from "@/styles/colors";
import { mqMobile } from "@/utils/mediaQuery";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionTitle({ eyebrow, title, description, id }: SectionTitleProps) {
  return (
    <Box sx={{ maxWidth: 640, mb: 5 }}>
      <Typography
        sx={{
          color: COLORS.primary[800],
          fontSize: "13px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          mb: 1.5,
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        id={id}
        component="h2"
        sx={{
          fontFamily: "var(--font-lexend-deca)",
          color: COLORS.gray[900],
          fontSize: "36px",
          fontWeight: 600,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          [mqMobile]: { fontSize: "28px" },
        }}
      >
        {title}
      </Typography>
      {description && (
        <Typography sx={{ color: COLORS.gray[600], fontSize: "17px", lineHeight: 1.6, mt: 2 }}>
          {description}
        </Typography>
      )}
    </Box>
  );
}
