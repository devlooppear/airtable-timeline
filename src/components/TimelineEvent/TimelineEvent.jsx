import { Box, Typography } from "@mui/material";
import assignLanes from "../../common/utils/assignLanes";
import timelineItems from "../../timelineItems";

const TimelineEvent = () => {
  const lanes = assignLanes(timelineItems);
  const allItems = lanes.flat();

  return (
    <Box p={2}>
      <Typography variant="h4" gutterBottom>
        Timeline
      </Typography>
      <Box
        display="grid"
        gridTemplateColumns={{
          xs: "repeat(auto-fill, minmax(200px, 1fr))",
          sm: "repeat(auto-fill, minmax(180px, 1fr))",
          md: "repeat(auto-fill, minmax(160px, 1fr))",
        }}
        gap={2}
      >
        {allItems.map((item) => (
          <Box
            key={item.id}
            sx={{
              border: "1px solid",
              borderColor: "grey.400",
              borderRadius: 1.5,
              boxShadow: 1,
              p: 2,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              cursor: "default",
              whiteSpace: "normal",
              wordBreak: "break-word",
              overflowWrap: "break-word",
              bgcolor: "background.paper",
              minHeight: 120,
            }}
          >
            <Typography variant="subtitle2" fontWeight="600" gutterBottom>
              {item.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {item.start} → {item.end}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default TimelineEvent;
