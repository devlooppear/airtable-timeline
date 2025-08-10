import ReactDOM from "react-dom/client";
import TimelineEvent from "./components/TimelineEvent/TimelineEvent";

function App() {
  return (
  <TimelineEvent />
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
