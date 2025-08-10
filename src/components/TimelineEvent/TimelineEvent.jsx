import { Box, Typography } from "@mui/material";
import assignLanes from "../../common/utils/assignLanes";
import timelineItems from "../../timelineItems";
import { FiClock, FiCheckCircle, FiFlag } from "react-icons/fi";
import systemColors from "../../constants/systemColors";

const icons = [FiClock, FiCheckCircle, FiFlag];

const TimelineEvent = () => {
  const lanes = assignLanes(timelineItems);
  const allItems = lanes.flat();

  return (
    <Box
      p={3}
      sx={{
        minHeight: "100vh",
        background: `
         linear-gradient(180deg, #ffffff, #7ac675, #7b9579)
        `,
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        sx={{

        }}
      >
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
        {allItems.map((item, idx) => {
          const IconComponent = icons[idx % icons.length];
          return (
            <Box
              key={item.id}
              sx={{
                border: "1px solid",
                borderColor: systemColors.GREY[300],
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
                bgcolor: systemColors.WHITE,
                minHeight: 120,
              }}
            >
              <IconComponent
                size={28}
                style={{ marginBottom: 8, color: systemColors.GREEN[500] }}
              />
              <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                {item.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {item.start} → {item.end}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default TimelineEvent;
