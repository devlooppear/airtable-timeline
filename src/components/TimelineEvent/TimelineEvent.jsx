import {  Typography } from "@mui/material";
import assignLanes from "../../common/utils/assignLanes";
import timelineItems from "../../timelineItems";
import { FiClock, FiCheckCircle, FiFlag } from "react-icons/fi";
import systemColors from "../../constants/systemColors";
import { Container, Header, TimelineCard, TimelineGrid } from "./TimelineEvent.style";

const icons = [FiClock, FiCheckCircle, FiFlag];

const TimelineEvent = () => {
  const lanes = assignLanes(timelineItems);
  const allItems = lanes.flat();

  return (
    <Container>
      <Header variant="h4" gutterBottom>
        Timeline
      </Header>
      <TimelineGrid>
        {allItems.map((item, idx) => {
          const IconComponent = icons[idx % icons.length];
          return (
            <TimelineCard key={item.id}>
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
            </TimelineCard>
          );
        })}
      </TimelineGrid>
    </Container>
  );
};

export default TimelineEvent;
