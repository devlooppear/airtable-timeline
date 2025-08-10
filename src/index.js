import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import { assignLanes } from "./common/utils/assignLanes.js";

function App() {
  const lanes = assignLanes(timelineItems);

  return (
    <div>
      <h2>Timeline</h2>
      {lanes.map((lane, laneIndex) => (
        <div key={laneIndex} style={{ display: "flex", marginBottom: "10px" }}>
          {lane.map(item => (
            <div
              key={item.id}
              style={{
                border: "1px solid black",
                padding: "4px",
                marginRight: "8px"
              }}
            >
              {item.name} ({item.start} → {item.end})
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);