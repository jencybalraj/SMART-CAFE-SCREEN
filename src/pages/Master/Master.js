import React, { useState } from "react";
import "./Master.css";

function Master() {

const [visible,setVisible] = useState(true);
const [message,setMessage] = useState("");
const [showPopup,setShowPopup] = useState(false);

const [formData, setFormData] = useState({
businessCode:"UPS",
location:"HQ",
companyName:"UNIPRO SOFTWARES SG PTE LTD",
receiptLine1:"AL-HAZIMA RESTAURANT PTE LTD",
receiptLine2:"AL-HAZIMA RESTAURANT PTE LTD",
address1:"45 KALLANG PUDDING ROAD",
address2:"#08-02",
city:"SINGAPORE",
state:"SINGAPORE",
postalCode:"349317",
phone:"",
fax:"",
email:"",
url:"",
displayMessage:"Good to consume within 2hrs from takeaway"
});

function handleChange(e){
setFormData({...formData,[e.target.name]:e.target.value});
}

function handleSave(){
setMessage("Updated Successfully");
setShowPopup(true);
}

function input(name,value,className=""){
return React.createElement("input",{
name:name,
value:value,
className:className,
onChange:handleChange
});
}

if(!visible) return null;

return React.createElement(
"div",
{className:"master-wrapper"},

React.createElement(
"div",
{className:"header"},
React.createElement("h1",null,"SMART ",
React.createElement("span",null,"Cafe"))
),

React.createElement(
"div",
{className:"top-menu"},
React.createElement("span",{className:"active"},"Master")
),

React.createElement(
"div",
{className:"form-container"},

React.createElement(
"table",
{className:"form-table"},
React.createElement(
"tbody",
null,

React.createElement(
"tr",
null,
React.createElement("td",null,"Business Unit Code"),
React.createElement(
"td",
null,
input("businessCode",formData.businessCode),
" ",
React.createElement(
"select",
{
name:"location",
value:formData.location,
onChange:handleChange
},
React.createElement("option",null,"HQ")
)
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Company Name"),
React.createElement(
"td",
null,
input("companyName",formData.companyName,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Company Name In Receipt (Line 1)"),
React.createElement(
"td",
null,
input("receiptLine1",formData.receiptLine1,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Company Name In Receipt (Line 2)"),
React.createElement(
"td",
null,
input("receiptLine2",formData.receiptLine2,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Address1"),
React.createElement(
"td",
null,
input("address1",formData.address1,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Address2"),
React.createElement(
"td",
null,
input("address2",formData.address2,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"City"),
React.createElement(
"td",
null,
input("city",formData.city),
"  State ",
input("state",formData.state)
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Postal Code"),
React.createElement(
"td",
null,
input("postalCode",formData.postalCode)
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Phone"),
React.createElement(
"td",
null,
input("phone",formData.phone),
"  Fax ",
input("fax",formData.fax)
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"E-mail"),
React.createElement(
"td",
null,
input("email",formData.email,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"URL"),
React.createElement(
"td",
null,
input("url",formData.url,"full-width")
)
),

React.createElement(
"tr",
null,
React.createElement("td",null,"Display Message"),
React.createElement(
"td",
null,
React.createElement("textarea",{
name:"displayMessage",
value:formData.displayMessage,
className:"full-width",
onChange:handleChange
})
)
),

React.createElement(
"tr",
null,
React.createElement(
"td",
{colSpan:2},

React.createElement(
"div",
{className:"master-buttons"},

React.createElement(
"button",
{className:"btn-save",onClick:handleSave},
"Save(F4)"
),

React.createElement(
"button",
{className:"btn-close",onClick:()=>setVisible(false)},
"Close(Esc)"
)

)

)
)

)
)

),

showPopup && React.createElement(
"div",
{className:"success-popup-overlay"},

React.createElement(
"div",
{className:"success-popup"},

React.createElement("p",null,message),

React.createElement(
"button",
{onClick:()=>setShowPopup(false)},
"OK"
)

)

)

);
}

export default Master;