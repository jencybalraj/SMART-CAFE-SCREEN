import React, { useState } from "react";
import "./HappyHours.css";

const HappyHours = ({ onExit }) => {
  const [promoCode, setPromoCode] = useState("");
  const [description, setDescription] = useState("");
  const [promoBegin, setPromoBegin] = useState("");
  const [promoEnd, setPromoEnd] = useState("");
  const [promoStart, setPromoStart] = useState("00:00");
  const [promoFinish, setPromoFinish] = useState("23:59");

  const [records, setRecords] = useState([]);

  const handleNew = () => {
    setPromoCode("");
    setDescription("");
    setPromoBegin("");
    setPromoEnd("");
    setPromoStart("00:00");
    setPromoFinish("23:59");
  };

  const handleSave = () => {
    if (!promoCode) {
      alert("Enter Promotion Code");
      return;
    }

    const newRecord = {
      promoCode,
      description,
      promoBegin,
      promoEnd,
      promoStart,
      promoFinish,
    };

    setRecords([...records, newRecord]);
    alert("Saved Successfully");
    handleNew();
  };

  const handleDelete = () => {
    const updated = records.filter((r) => r.promoCode !== promoCode);
    setRecords(updated);
    alert("Deleted Successfully");
    handleNew();
  };

  const handleExit = () => {
    if (onExit) onExit();
  };

  return React.createElement(
    "div",
    { className: "happy-container" },

    React.createElement(
      "h1",
      { className: "logo" },
      "SMART ",
      React.createElement("span", null, "Café")
    ),

    React.createElement("h3", null, "Promotion and Happy Hours"),

    React.createElement(
      "div",
      { className: "form-section" },

      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Promotion Code"),
        React.createElement("input", {
          value: promoCode,
          onChange: (e) => setPromoCode(e.target.value),
        })
      ),

      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Description"),
        React.createElement("input", {
          value: description,
          onChange: (e) => setDescription(e.target.value),
        })
      ),

      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Promo Begin"),
        React.createElement("input", {
          type: "date",
          value: promoBegin,
          onChange: (e) => setPromoBegin(e.target.value),
        })
      ),

      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Promo End"),
        React.createElement("input", {
          type: "date",
          value: promoEnd,
          onChange: (e) => setPromoEnd(e.target.value),
        })
      ),

      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Promo Start"),
        React.createElement("input", {
          type: "time",
          value: promoStart,
          onChange: (e) => setPromoStart(e.target.value),
        })
      ),

      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Promo End"),
        React.createElement("input", {
          type: "time",
          value: promoFinish,
          onChange: (e) => setPromoFinish(e.target.value),
        })
      )
    ),

    React.createElement(
      "table",
      { className: "promo-table" },

      React.createElement(
        "thead",
        null,
        React.createElement(
          "tr",
          null,
          React.createElement("th", null, "Promo Code"),
          React.createElement("th", null, "Description"),
          React.createElement("th", null, "Begin"),
          React.createElement("th", null, "End"),
          React.createElement("th", null, "Start Time"),
          React.createElement("th", null, "End Time")
        )
      ),

      React.createElement(
        "tbody",
        null,
        records.map((item, index) =>
          React.createElement(
            "tr",
            { key: index },
            React.createElement("td", null, item.promoCode),
            React.createElement("td", null, item.description),
            React.createElement("td", null, item.promoBegin),
            React.createElement("td", null, item.promoEnd),
            React.createElement("td", null, item.promoStart),
            React.createElement("td", null, item.promoFinish)
          )
        )
      )
    ),

    React.createElement(
      "div",
      { className: "button-group" },

      React.createElement(
        "button",
        { className: "btn new", onClick: handleNew },
        "New"
      ),

      React.createElement(
        "button",
        { className: "btn save", onClick: handleSave },
        "Save"
      ),

      React.createElement(
        "button",
        { className: "btn delete", onClick: handleDelete },
        "Delete"
      ),

      React.createElement(
        "button",
        { className: "btn exit", onClick: handleExit },
        "Exit"
      )
    )
  );
};

export default HappyHours;