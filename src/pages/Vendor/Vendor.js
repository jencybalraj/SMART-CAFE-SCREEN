
import React, { useState, useEffect } from "react";
import "./Vendor.css";

const Vendor = () => {

  const [visible, setVisible] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  /* NEW STATES FOR WINDOW MENU */
  const [showMenu,setShowMenu] = useState(false);
  const [maximize,setMaximize] = useState(false);
  const [minimize,setMinimize] = useState(false);

  /* ALT + F4 CLOSE */
  useEffect(()=>{

    const keyHandler = (e)=>{
      if(e.altKey && e.key === "F4"){
        setShowSearch(false)
      }
    }

    window.addEventListener("keydown",keyHandler)
    return ()=>window.removeEventListener("keydown",keyHandler)

  },[])

  const [formData, setFormData] = useState({
    vendorCode: "VEN000001",
    contactPerson: "",
    companyName: "",
    email: "",
    handPhone: "",
    officeAddress: "",
    city: "Singapore",
    postalCode: "",
    phone: "",
    gstType: "Select",
    gst: "0",
    active: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleNew = () => {
    setFormData({
      vendorCode: "",
      contactPerson: "",
      companyName: "",
      email: "",
      handPhone: "",
      officeAddress: "",
      city: "",
      postalCode: "",
      phone: "",
      gstType: "Select",
      gst: "",
      active: false
    });
  };

 const handleSave = () => {

  setShowMessage(true);

  setTimeout(() => {
    setShowMessage(false);
  }, 2000);

};
  if (!visible) return null;

  return React.createElement(
    "div",
    { className: "vendor-screen" },

    React.createElement(
      "div",
      { className: "vendor-box" },

      React.createElement(
        "div",
        { className: "vendor-header" },
        React.createElement(
          "h1",
          null,
          "SMART ",
          React.createElement("span", null, "Café")
        )
      ),

      React.createElement(
        "div",
        { className: "vendor-form" },

        React.createElement(
          "table",
          null,

          React.createElement(
            "tbody",
            null,

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Vendor Code"),
              React.createElement(
                "td",
                null,
                React.createElement(
                  "div",
                  { className: "vendor-code-box" },

                  React.createElement("input", {
                    name: "vendorCode",
                    value: formData.vendorCode,
                    onChange: handleChange
                  }),

                  React.createElement(
                    "button",
                    {
                      className: "dot-btn",
                      onClick: () => setShowSearch(true)
                    },
                    "..."
                  )
                )
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Contact Person"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "contactPerson",
                  value: formData.contactPerson,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Company Name"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "companyName",
                  value: formData.companyName,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "EMail Id"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "email",
                  value: formData.email,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Hand Phone"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "handPhone",
                  value: formData.handPhone,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Office Address"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "officeAddress",
                  value: formData.officeAddress,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "City"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "city",
                  value: formData.city,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "PostalCode"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "postalCode",
                  value: formData.postalCode,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Phone"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "phone",
                  value: formData.phone,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "GST Type"),
              React.createElement(
                "td",
                null,
                React.createElement(
                  "select",
                  {
                    name: "gstType",
                    value: formData.gstType,
                    onChange: handleChange
                  },
                  React.createElement("option", null, "Select"),
                  React.createElement("option", null, "Inclusive"),
                  React.createElement("option", null, "Exclusive")
                )
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "GST"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  name: "gst",
                  value: formData.gst,
                  onChange: handleChange
                })
              )
            ),

            React.createElement(
              "tr",
              null,
              React.createElement("td", null, "Active"),
              React.createElement(
                "td",
                null,
                React.createElement("input", {
                  type: "checkbox",
                  name: "active",
                  checked: formData.active,
                  onChange: handleChange
                })
              )
            )
          )
        )
      ),

      React.createElement(
        "div",
        { className: "vendor-buttons" },
showMessage &&
React.createElement(
  "div",
  { className: "message-overlay" },

  React.createElement(
    "div",
    { className: "message-box" },

    React.createElement(
      "div",
      { className: "message-title" },
      "Message"
    ),

    React.createElement(
      "div",
      { className: "message-body" },
      "Successfully Updated"
    ),

    React.createElement(
      "div",
      { className: "message-buttons" },

      React.createElement(
        "button",
        {
          className: "ok-btn",
          onClick: () => setShowMessage(false)
        },
        "✔"
      ),

      React.createElement(
        "button",
        {
          className: "cancel-btn",
          onClick: () => setShowMessage(false)
        },
        "✖"
      )
    )

  )
),
        React.createElement(
          "button",
          { className: "btn-new", onClick: handleNew },
          "New(F3)"
        ),

        React.createElement(
          "button",
          { className: "btn-save", onClick: handleSave },
          "Save(F4)"
        ),

        React.createElement(
          "button",
          { className: "btn-close", onClick: () => setVisible(false) },
          "Close(Esc)"
          
        )
        
        
      )
      
    ),
    

    /* SEARCH POPUP */
    showSearch &&
      React.createElement(
        "div",
        { className: "search-overlay" },

        React.createElement(
          "div",
          { className: `search-window ${maximize?"maximize-window":""} ${minimize?"minimize-window":""}` },

          React.createElement(
            "div",
            { className: "search-title" },

            "Help Search",

            React.createElement(
              "div",
              { className: "window-controls" },

              React.createElement(
                "button",
                { onClick:()=>setShowMenu(!showMenu) },
                "☰"
              ),

              React.createElement(
                "button",
                { onClick:()=>setMinimize(true) },
                "_"
              ),

              React.createElement(
                "button",
                { onClick:()=>setMaximize(!maximize) },
                "□"
              ),

              React.createElement(
                "button",
                { onClick:()=>setShowSearch(false) },
                "X"
              )
            )
          ),

          showMenu &&
          React.createElement(
            "div",
            { className: "system-menu" },

            React.createElement("div",{onClick:()=>setMaximize(false)},"Restore"),
            React.createElement("div",null,"Move"),
            React.createElement("div",null,"Size"),
            React.createElement("div",{onClick:()=>setMinimize(true)},"Minimize"),
            React.createElement("div",{onClick:()=>setMaximize(true)},"Maximize"),
            React.createElement("div",{onClick:()=>setShowSearch(false)},"Close Alt+F4")
          )
          ,
React.createElement(

  "div",
  { className: "search-body" },

  React.createElement(
    "div",
    { className: "search-top" },

    React.createElement("span", null, "Search"),

    React.createElement(
      "select",
      null,
      React.createElement("option", null, "Name"),
      React.createElement("option", null, "VendorCode")
    ),

    React.createElement(
      "span",
      { className: "records" },
      "0 Records Found"
    )
  ),

  React.createElement(

    "div",
    { className: "search-radio" },

    React.createElement(
      "label",
      null,
      React.createElement("input", { type: "radio", name: "s", defaultChecked: true }),
      " Start"
    ),

    React.createElement(
      "label",
      null,
      React.createElement("input", { type: "radio", name: "s" }),
      " End"
    ),

    React.createElement(
      "label",
      null,
      React.createElement("input", { type: "radio", name: "s" }),
      " Any"
    )
  ),

  React.createElement(
    "div",
    { className: "search-input" },

    "Name ",
    React.createElement("input", { type: "text" })
  ),

  React.createElement(
    "div",
    { className: "result-header" }
  ),

  React.createElement(

    "table",
    { className: "result-table" },

    React.createElement(
      "thead",
      null,
      React.createElement(
        "tr",
        null,
        React.createElement("th", null, "Code"),
        React.createElement("th", null, "Name")
      )
    ),

    React.createElement(
      "tbody",
      null,
      React.createElement(
        "tr",
        null,
        React.createElement("td", null, ""),
        React.createElement("td", null, "")
      ),
      React.createElement(
        "tr",
        null,
        React.createElement("td", null, ""),
        React.createElement("td", null, "")
      )
    )

  )

)
        )
      )
  );
};

export default Vendor;

