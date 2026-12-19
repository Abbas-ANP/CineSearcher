import { QueryClientProvider } from "react-query";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import queryClient from "utils/queryClient";

import MovieSearch from "./Pages/MovieSearch";

const App = () => (
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <ToastContainer />
      <MovieSearch />
    </QueryClientProvider>
  </BrowserRouter>
);

export default App;
