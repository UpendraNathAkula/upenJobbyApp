
let classForHeading = "headingClass";
let classForPara = "paraClass";
let headElement = document.getElementById("parentId");
let htmlElement = (
    <div className="bgi">
        <h1 className={classForHeading}>
            Hi Upendra Nath. Welcome to our React world.
          </h1>
        <p className={classForPara}>
            Let us change the world through out your life till next life.
          </p>
    </div>
);
ReactDOM.render(htmlElement, headElement);


