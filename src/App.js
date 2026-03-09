import React from "react";
import { Routes, Route } from "react-router-dom";

import Master from "./pages/Master/Master";
import Vendor from "./pages/Vendor/Vendor";
import RewardPoint from "./pages/RewardPoint/RewardPoint";
import HappyHours from "./pages/HappyHours/HappyHours";
import Printersettings from "./pages/Printersettings/Printersettings";

function App() {
  return React.createElement(
    Routes,
    null,

    React.createElement(Route, {
      path: "/",
      element: React.createElement(Master)
    }),

    React.createElement(Route, {
      path: "/master",
      element: React.createElement(Master)
    }),

    React.createElement(Route, {
      path: "/vendor",
      element: React.createElement(Vendor)
    }),

    React.createElement(Route, {
      path: "/RewardPoint",
      element: React.createElement(RewardPoint)
    }),

    React.createElement(Route, {
      path: "/HappyHours",
      element: React.createElement(HappyHours)
    }),
    React.createElement(Route, {
      path: "/Printersettings",
      element: React.createElement(Printersettings)
    })
  );
}

export default App;