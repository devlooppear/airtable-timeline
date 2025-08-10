import React, { createContext, useState, useEffect } from "react";
import initialTimelineItems from "../timelineItems";

export const TimelineEventContext = createContext();

export const TimelineEventProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem("timelineItems");
    return stored ? JSON.parse(stored) : initialTimelineItems;
  });

  useEffect(() => {
    localStorage.setItem("timelineItems", JSON.stringify(items));
  }, [items]);

  const addItem = (newItem) => {
    setItems((prev) => [...prev, newItem]);
  };

  const updateItem = (updatedItem) => {
    setItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <TimelineEventContext.Provider
      value={{ items, addItem, updateItem, deleteItem }}
    >
      {children}
    </TimelineEventContext.Provider>
  );
};
