/**
 * Takes an array of items and assigns them to lanes based on start/end dates.
 * @returns an array of arrays containing items.
 */
const assignLanes = (items) => {
  try {
    const sortedItems = items.slice().sort((a, b) =>
      new Date(a.start) - new Date(b.start)
    );
    const lanes = [];

    const assignItemToLane = (item) => {
      for (const lane of lanes) {
        if (new Date(lane[lane.length - 1].end) < new Date(item.start)) {
          lane.push(item);
          return;
        }
      }
      lanes.push([item]);
    };

    for (const item of sortedItems) {
      assignItemToLane(item);
    }

    return lanes;
  } catch (error) {
    console.error("Erro ao atribuir lanes:", error);
    return [];
  }
};

export default assignLanes;
