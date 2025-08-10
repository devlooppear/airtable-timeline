import { Typography, Box } from "@mui/material";
import systemColors from "../../../../constants/systemColors";

const TimelineHeader = ({ monthlyTicks }) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      maxWidth: "80vw",
      mx: "auto",
      height: 30,
      mb: 2,
      userSelect: "none",
      color: systemColors.GREY[700],
      fontWeight: "600",
    }}
  >
    {monthlyTicks.map((tickDate) => (
      <Typography
        key={tickDate.toISOString()}
        variant="caption"
        sx={{ whiteSpace: "nowrap", flexShrink: 0, textAlign: "center" }}
      >
        {tickDate.toLocaleString("default", {
          month: "short",
          year: "2-digit",
        })}
      </Typography>
    ))}
  </Box>
);

export default TimelineHeader;
