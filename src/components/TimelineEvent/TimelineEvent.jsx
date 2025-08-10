import { useState, useContext } from "react";
import { Container, Header } from "./TimelineEvent.style";
import { Box, IconButton } from "@mui/material";
import { LuCalendarClock, LuZoomIn, LuZoomOut } from "react-icons/lu";
import assignLanes from "../../common/utils/assignLanes";
import systemColors from "../../constants/systemColors";
import {
  daysBetween,
  generateMonthlyTicks,
  getDateRange,
} from "../../common/utils/date";
import TimelineLane from "./components/TimelineLane/TimelineLane";
import TimelineHeader from "./components/TimelineHeader/TimelineHeader";

import { TimelineEventContext } from "../../providers/TimelineEventProvider";

const TimelineEvent = () => {
  const { items: timelineItems } = useContext(TimelineEventContext) || {
    items: [],
  };

  const allItems = timelineItems.length ? timelineItems : [];

  const lanes = assignLanes(allItems);
  const [timelineStart, timelineEnd] = getDateRange(allItems);
  const totalDays = daysBetween(timelineStart, timelineEnd);
  const timelineDurationDays = totalDays;
  const monthlyTicks = generateMonthlyTicks(timelineStart, timelineEnd);

  const [scale, setScale] = useState(1);

  const zoomIn = () => setScale((s) => Math.min(s + 0.25, 3));
  const zoomOut = () => setScale((s) => Math.max(s - 0.25, 0.5));

  return (
    <Container>
      <Header
        variant="h4"
        gutterBottom
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          color: systemColors.PURPLE[800],
        }}
      >
        <LuCalendarClock size={28} />
        Timeline
        <Box sx={{ marginLeft: "auto", display: "flex", gap: 1 }}>
          <IconButton
            aria-label="Zoom out"
            size="small"
            onClick={zoomOut}
            disabled={scale <= 0.5}
          >
            <LuZoomOut />
          </IconButton>
          <IconButton
            aria-label="Zoom in"
            size="small"
            onClick={zoomIn}
            disabled={scale >= 3}
          >
            <LuZoomIn />
          </IconButton>
        </Box>
      </Header>

      <Box
        sx={{
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: `calc(100% / ${scale})`,
          transition: "transform 0.3s ease, width 0.3s ease",

          overflowX: "hidden",
        }}
      >
        <TimelineHeader monthlyTicks={monthlyTicks} />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            width: "100%",
            mb: 1,
          }}
        >
          {lanes.map((lane, idx) => (
            <TimelineLane
              key={idx}
              lane={lane}
              timelineStart={timelineStart}
              timelineDurationDays={timelineDurationDays}
            />
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default TimelineEvent;
