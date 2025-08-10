import { Box, Typography } from "@mui/material";
import { useState, useRef, useEffect } from "react";
import systemColors from "../../../../constants/systemColors";
import { getPositionPercent, parseDate } from "../../../../common/utils/date";

const TimelineItem = ({
  item,
  timelineStart,
  timelineDurationDays,
  prevEndPercent,
}) => {
  const [hovered, setHovered] = useState(false);
  const [expandLeft, setExpandLeft] = useState(false);
  const boxRef = useRef(null);

  const itemStartPercent = getPositionPercent(
    parseDate(item.start),
    timelineStart,
    timelineDurationDays
  );
  const itemEndPercent = getPositionPercent(
    parseDate(item.end),
    timelineStart,
    timelineDurationDays
  );
  const baseWidthPercent = Math.max(itemEndPercent - itemStartPercent, 3);

  let marginLeftPercent = 0;
  if (prevEndPercent !== null) {
    marginLeftPercent = Math.max(itemStartPercent - prevEndPercent, 0);
  } else {
    marginLeftPercent = itemStartPercent;
  }

  const hoverWidthPercent = Math.min(baseWidthPercent + 15, 100);

  useEffect(() => {
    if (hovered && boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      const viewportWidth =
        window.innerWidth || document.documentElement.clientWidth;

      setExpandLeft(viewportWidth - rect.right < 200);
    } else {
      setExpandLeft(false);
    }
  }, [hovered]);

  return (
    <Box
      key={item.id}
      ref={boxRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        flexShrink: 0,
        width: hovered ? `${hoverWidthPercent}%` : `${baseWidthPercent - 1}%`,
        bgcolor: systemColors.WHITE,
        border: `1px solid ${systemColors.GREY[300]}`,
        borderRadius: 1.5,
        boxShadow: hovered ? 6 : 1,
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

        position: hovered ? "relative" : "relative",
        zIndex: hovered ? 1300 : "auto",

        ml: hovered
          ? expandLeft
            ? `calc(${marginLeftPercent}% - ${
                hoverWidthPercent - baseWidthPercent
              }%)`
            : `${marginLeftPercent}%`
          : `${marginLeftPercent}%`,

        transition:
          "width 0.3s ease, box-shadow 0.3s ease, margin-left 0.3s ease",
      }}
    >
      <Typography
        variant="subtitle2"
        fontWeight="600"
        noWrap={!hovered}
        sx={{ transition: "all 0.3s ease" }}
      >
        {item.name}
      </Typography>
      <Typography
        variant="caption"
        color="text.secondary"
        noWrap={!hovered}
        sx={{ transition: "all 0.3s ease" }}
      >
        {item.start} → {item.end}
      </Typography>
    </Box>
  );
};

export default TimelineItem;
