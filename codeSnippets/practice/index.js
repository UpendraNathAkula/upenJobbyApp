const Home = (props) => {
  const { name, age } = props;
  return (
    <h1>
      `${name} is ${age} years old`
    </h1>
  );
};

export default Home;
