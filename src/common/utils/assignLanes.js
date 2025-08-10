const assignLanes = (items = []) => {
  if (!Array.isArray(items) || items.length === 0) return [];

  try {
    const validItems = items.filter(
      (item) =>
        item &&
        item.start &&
        item.end &&
        !isNaN(new Date(item.start)) &&
        !isNaN(new Date(item.end))
    );

    validItems.sort((a, b) => new Date(a.start) - new Date(b.start));

    const lanes = [];

    validItems.forEach((item) => {
      const lane = lanes.find(
        (lane) => new Date(lane[lane.length - 1].end) < new Date(item.start)
      );

      if (lane) lane.push(item);
      else lanes.push([item]);
    });

    return lanes;
  } catch (error) {
    console.error("Erro ao atribuir lanes:", error);
    return [];
  }
};

export default assignLanes;
