import { Link, Route, Routes } from "react-router-dom";
import Form from "./components/Form";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Form />} />
      {/* <Route path="/form-data" element={<FormData />} /> */}
    </Routes>
  );
}

export default App;
