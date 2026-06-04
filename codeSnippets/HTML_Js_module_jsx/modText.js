let headElement = document.getElementById("parentId");

let headingElement = React.createElement("h1", {
    className: "headingClass",
    children: "Hi Upendra Nath. Welcome to our React world.",
});
ReactDOM.render(headingElement, headElement);