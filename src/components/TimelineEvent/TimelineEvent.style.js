import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import systemColors from "../../constants/systemColors";

export const Container = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  padding: theme.spacing(3),
  background: `linear-gradient(180deg, ${systemColors.PURPLE[50]}, ${systemColors.PURPLE[100]}, ${systemColors.PURPLE[200]})`,
}));

export const Header = styled(Typography)(({ theme }) => ({
  paddingBottom: theme.spacing(1),
  color: systemColors.GREY[900],
}));

export const TimelineGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
  gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",

  [theme.breakpoints.up("xs")]: {
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  },
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
  },
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
  },
}));

export const TimelineCard = styled(Box)(({ theme }) => ({
  border: "1px solid",
  borderColor: systemColors.GREY[300],
  borderRadius: theme.shape.borderRadius * 1.5,
  boxShadow: theme.shadows[1],
  padding: theme.spacing(2),
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  cursor: "default",
  whiteSpace: "normal",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  backgroundColor: systemColors.WHITE,
  minHeight: 120,
}));
