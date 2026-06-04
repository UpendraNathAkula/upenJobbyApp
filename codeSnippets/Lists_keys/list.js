import "./list.css";

const UserProfile = (props) => {
  const { imageUrl, name, role } = props;
  return (
    <div className="user-card-container">
      <img className="avatar" alt="avatar" src={imageUrl} />
      <div className="user-details-container">
        <h1 className="user-name">{name}</h1>
        <p className="user-designation">{role}</p>
      </div>
    </div>
  );
};
export default UserProfile;
