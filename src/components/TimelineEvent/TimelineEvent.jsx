import { Container, Header } from "./TimelineEvent.style";
import { Box } from "@mui/material";
import assignLanes from "../../common/utils/assignLanes";
import timelineItems from "../../timelineItems";
import systemColors from "../../constants/systemColors";
import {
  daysBetween,
  generateMonthlyTicks,
  getDateRange,
} from "../../common/utils/date";
import TimelineLane from "./components/TimelineLane/TimelineLane";
import TimelineHeader from "./components/TimelineHeader/TimelineHeader";
import { LuCalendarClock } from "react-icons/lu";

const TimelineEvent = () => {
  const lanes = assignLanes(timelineItems);
  const allItems = timelineItems;
  const [timelineStart, timelineEnd] = getDateRange(allItems);
  const timelineDurationDays = daysBetween(timelineStart, timelineEnd);
  const monthlyTicks = generateMonthlyTicks(timelineStart, timelineEnd);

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
      </Header>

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
    </Container>
  );
};

export default TimelineEvent;
