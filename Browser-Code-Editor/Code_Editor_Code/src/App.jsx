import { useState } from "react";
import { Box } from "@chakra-ui/react";
import CodeEditor from "./components/CodeEditor";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Box >
      <CodeEditor />;
    </Box>
  );
}

export default App;
