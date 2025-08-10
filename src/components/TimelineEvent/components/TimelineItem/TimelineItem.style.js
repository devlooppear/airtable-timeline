import { styled } from "@mui/material/styles";
import { Box, Typography, TextField } from "@mui/material";
import systemColors from "../../../../constants/systemColors";

export const ItemBox = styled(Box, {
  shouldForwardProp: (prop) =>
    !["hovered", "expandLeft", "marginLeft", "hoverWidth", "baseWidth"].includes(prop),
})(({ hovered, expandLeft, marginLeft, hoverWidth, baseWidth }) => ({
  flexShrink: 0,
  width: hovered ? `${hoverWidth}%` : `${baseWidth - 1}%`,
  backgroundColor: systemColors.WHITE,
  border: `1px solid ${systemColors.GREY[300]}`,
  borderRadius: 12,
  boxShadow: hovered ? "0px 6px 10px rgba(0,0,0,0.12)" : "0px 1px 3px rgba(0,0,0,0.1)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  overflow: "hidden",
  textAlign: "center",
  whiteSpace: hovered ? "normal" : "nowrap",
  textOverflow: "ellipsis",
  minHeight: 60,
  userSelect: "none",
  boxSizing: "border-box",
  position: "relative",
  zIndex: hovered ? 1300 : "auto",
  marginLeft: hovered
    ? expandLeft
      ? `calc(${marginLeft}% - ${hoverWidth - baseWidth}%)`
      : `${marginLeft}%`
    : `${marginLeft}%`,
  transition: "width 0.3s ease, box-shadow 0.3s ease, margin-left 0.3s ease",
}));

export const ItemName = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "hovered",
})(({ hovered }) => ({
  transition: "all 0.3s ease",
  fontWeight: 600,
  whiteSpace: hovered ? "normal" : "nowrap",
}));

export const ItemDates = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "hovered",
})(({ hovered }) => ({
  transition: "all 0.3s ease",
  whiteSpace: hovered ? "normal" : "nowrap",
  color: systemColors.GREY[600],
}));

export const ItemNameInput = styled(TextField)({
  "& .MuiInputBase-input": {
    fontWeight: 600,
    fontSize: "1rem",
    textAlign: "center",
    paddingLeft: 0,
    paddingRight: 0,
    paddingTop: 2,
    paddingBottom: 2,
  },
});
