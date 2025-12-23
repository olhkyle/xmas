import "./App.css";
import PixelChristmasTree from "./ChristmasTree";

function App() {
  return (
    <div className="screen">
      <h1
        style={{
          position: "absolute",
          top: "48px",
          fontSize: "32px",
          fontWeight: 900,
        }}
      >
        Merry Christmas
      </h1>
      <PixelChristmasTree />
    </div>
  );
}

export default App;
