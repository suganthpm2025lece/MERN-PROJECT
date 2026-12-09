
const Home = () => {
  const email = localStorage.getItem("userEmail");

  return (
    <div style={{ padding: "10px" }}>
      <h2>Welcome</h2>
      <p>Name : suganth</p>
      <p>Email : {email}</p>
    </div>
  );
};

export default Home;
