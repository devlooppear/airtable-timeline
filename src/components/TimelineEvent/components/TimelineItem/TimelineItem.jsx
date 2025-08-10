import { useState, useRef, useEffect, useContext } from "react";
import {
  ItemBox,
  ItemName,
  ItemDates,
  ItemNameInput,
} from "./TimelineItem.style";
import { getPositionPercent, parseDate } from "../../../../common/utils/date";
import { TimelineEventContext } from "../../../../providers/TimelineEventProvider";

const TimelineItem = ({
  item,
  timelineStart,
  timelineDurationDays,
  prevEndPercent,
}) => {
  const { updateItem } = useContext(TimelineEventContext);

  const [hovered, setHovered] = useState(false);
  const [expandLeft, setExpandLeft] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(item.name);

  const boxRef = useRef(null);
  const inputRef = useRef(null);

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

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const saveName = () => {
    setIsEditing(false);
    if (name.trim() === "") {
      setName(item.name);
    } else if (name !== item.name) {
      updateItem({ ...item, name: name.trim() });
    }
  };

  const cancelEdit = () => {
    setName(item.name);
    setIsEditing(false);
  };

  return (
    <ItemBox
      key={item.id}
      ref={boxRef}
      hovered={hovered}
      expandLeft={expandLeft}
      marginLeft={marginLeftPercent}
      hoverWidth={hoverWidthPercent}
      baseWidth={baseWidthPercent}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onDoubleClick={() => setIsEditing(true)}
      sx={{
        cursor: isEditing ? "text" : "pointer",
        userSelect: isEditing ? "text" : "none",
      }}
    >
      {isEditing ? (
        <ItemNameInput
          inputRef={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={saveName}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveName();
            if (e.key === "Escape") cancelEdit();
          }}
          variant="standard"
          fullWidth
        />
      ) : (
        <>
          <ItemName variant="subtitle2" hovered={hovered}>
            {name}
          </ItemName>
          <ItemDates variant="caption" hovered={hovered}>
            {item.start} → {item.end}
          </ItemDates>
        </>
      )}
    </ItemBox>
  );
};

export default TimelineItem;
