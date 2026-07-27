import { useEffect } from "react";
import { supabase } from "./services/supabase";

function App() {
  useEffect(() => {
    console.log("Supabase Connected:", supabase);
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>GSV Business Manager</h1>
      <h2>Supabase Connected Successfully 🚀</h2>
    </div>
  );
}

export default App;