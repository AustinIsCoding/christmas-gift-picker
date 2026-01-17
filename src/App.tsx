import { Toaster } from "@/components/ui/sonner";
import Home from "./pages/Home";

const App = () => {
  return (
    <>
      <Toaster position="top-center" richColors />
      <Home />
    </>
  );
};

export default App;
