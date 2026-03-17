import React from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import CreatePO from "./components/CreatePO";

const darkTheme = createTheme({
palette: {
mode: "dark",
},
});

function App() {

return (

<ThemeProvider theme={darkTheme}>
<CssBaseline />

<Layout>

<Dashboard />

<hr style={{margin:"40px 0"}}/>

<CreatePO />

</Layout>

</ThemeProvider>

);

}

export default App;
