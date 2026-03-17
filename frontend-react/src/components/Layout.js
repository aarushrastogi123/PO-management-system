import React from "react";
import { Drawer, List, ListItem, ListItemText, AppBar, Toolbar, Typography } from "@mui/material";

const drawerWidth = 220;

function Layout({ children }) {

return (

<div style={{ display: "flex" }}>

<AppBar position="fixed" sx={{ zIndex: 1201 }}> <Toolbar> <Typography variant="h6">ERP Purchase System</Typography> </Toolbar> </AppBar>

<Drawer
variant="permanent"
sx={{
width: drawerWidth,
flexShrink: 0,
"& .MuiDrawer-paper": {
width: drawerWidth,
boxSizing: "border-box"
}
}}

>

<Toolbar />

<List>

<ListItem button>
<ListItemText primary="Dashboard" />
</ListItem>

<ListItem button>
<ListItemText primary="Create Purchase Order" />
</ListItem>

<ListItem button>
<ListItemText primary="Purchase Orders" />
</ListItem>

</List>

</Drawer>

<div style={{ flexGrow: 1, padding: "80px 40px" }}>

{children}

</div>

</div>

);

}

export default Layout;
