import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { AppBar, Toolbar, Typography } from "@mui/material";
import "./TopBar.css";
import models from "../../modelData/models";

function TopBar() {
  const location = useLocation();
  const params = useParams();
  const [context, setContext] = useState("");
  
  const yourName = "YOUR_NAME_HERE"; 

  useEffect(() => {
    let newContext = "";
    const { userId } = params;

    if (userId) {
      const user = models.userModel(userId);
      if (user) {
        if (location.pathname.startsWith("/users/")) {
          newContext = `${user.first_name} ${user.last_name}`;
        } else if (location.pathname.startsWith("/photos/")) {
          newContext = `Photos of ${user.first_name} ${user.last_name}`;
        }
      }
    }
    setContext(newContext);
  }, [location, params]);

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {yourName}
        </Typography>
        <Typography variant="h6" component="div">
          {context}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
export default TopBar;