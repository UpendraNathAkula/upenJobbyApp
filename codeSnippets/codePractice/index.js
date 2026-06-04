import "./index.css";

const ListComponent = (props) => {
  let { headerText, description, className } = props;
  return (
    <li className={`${className} listStyle`}>
      <div className="listCard">
        <h1 className="listHeading">{headerText}</h1>
        <p className="listPara">{description}</p>
        <button className="listButton">Show More</button>
      </div>
    </li>
  );
};

export default ListComponent;
