import React from "react";
import "./RewardPoint.css";

const RewardPoint = () => {

  return React.createElement(
    "div",
    { className: "desktop" },

    React.createElement(
      "div",
      { className: "form-window" },

      /* Logo */
      React.createElement(
        "div",
        { className: "logo" },
        React.createElement("span", { className: "smart" }, "SMART"),
        React.createElement("span", { className: "cafe" }, " Café")
      ),

      /* Top Section */
      React.createElement(
        "div",
        { className: "top-section" },

        /* Left Side */
        React.createElement(
          "div",
          { className: "left-side" },

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "Start Month"),
            React.createElement("input", { type: "month" })
          ),

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "Amount"),
            React.createElement("input", { type: "text" })
          ),

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "Discount%"),
            React.createElement("input", { type: "text" })
          ),

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "Reward Points"),
            React.createElement("input", { type: "text" })
          )
        ),

        /* Right Side */
        React.createElement(
          "div",
          { className: "right-side" },

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "End Month"),
            React.createElement("input", { type: "month" })
          ),

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "Redeem points"),
            React.createElement("input", { type: "text" })
          ),

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "BDAY Discount"),
            React.createElement("input", { type: "text" })
          )
        )
      ),

      /* Table */
      React.createElement(
        "table",
        { className: "reward-table" },

        React.createElement(
          "thead",
          null,
          React.createElement(
            "tr",
            null,
            React.createElement("th", null, "StartMonth"),
            React.createElement("th", null, "End Month"),
            React.createElement("th", null, "Amount"),
            React.createElement("th", null, "Points"),
            React.createElement("th", null, "Discount"),
            React.createElement("th", null, "DefaultDisc"),
            React.createElement("th", null, "DefaultPoint")
          )
        ),

        React.createElement(
          "tbody",
          null,
          React.createElement(
            "tr",
            { className: "selected" },
            React.createElement("td", null, "01/11/2020"),
            React.createElement("td", null, "30/12/2020"),
            React.createElement("td", null, "10.00"),
            React.createElement("td", null, "1000.00"),
            React.createElement("td", null, "20.00"),
            React.createElement("td", null, "5.00"),
            React.createElement("td", null, "10.00")
          )
        )
      ),

      /* Buttons */
      React.createElement(
        "div",
        { className: "button-area" },

        React.createElement("button", null, "Save"),
        React.createElement("button", null, "Clear"),
        React.createElement("button", null, "Exit")
      )
    )
  );
};

export default RewardPoint;