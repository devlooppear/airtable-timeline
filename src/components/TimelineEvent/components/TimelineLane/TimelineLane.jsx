import { Box } from "@mui/material";
import systemColors from "../../../../constants/systemColors";
import TimelineItem from "../TimelineItem/TimelineItem";
import { getPositionPercent, parseDate } from "../../../../common/utils/date";

const TimelineLane = ({ lane, timelineStart, timelineDurationDays }) => {
  let prevEndPercent = null;

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <Box
        id="timeline-lane-container"
        sx={{
          display: "flex",
          height: 80,
          bgcolor: systemColors.PURPLE[50],
          borderRadius: 2,
          px: 1,
          width: "95%",
          alignItems: "center",
        }}
      >
        {lane.map((item) => {
          getPositionPercent(
            parseDate(item.start),
            timelineStart,
            timelineDurationDays
          );

          const currentPrevEndPercent = prevEndPercent;
          prevEndPercent = getPositionPercent(
            parseDate(item.end),
            timelineStart,
            timelineDurationDays
          );

          return (
            <TimelineItem
              id={`timeline-item-${item.id}`}
              key={item.id}
              item={item}
              timelineStart={timelineStart}
              timelineDurationDays={timelineDurationDays}
              prevEndPercent={currentPrevEndPercent}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default TimelineLane;
