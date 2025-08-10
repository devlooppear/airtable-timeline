import ReactDOM from "react-dom/client";
import TimelineEvent from "./components/TimelineEvent/TimelineEvent";
import { TimelineEventProvider } from "./providers/TimelineEventProvider";

function App() {
  return (
    <TimelineEventProvider>
      <TimelineEvent />
    </TimelineEventProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
