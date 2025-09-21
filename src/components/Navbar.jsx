import { Link, useNavigate } from "react-router-dom";
import { Layout, Menu, Button } from "antd";

const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Header
      style={{
        width: "100%",
        padding: 0,
        backgroundColor: "#001529",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Left Side Menu */}
      <Menu
        theme="dark"
        mode="horizontal"
        defaultSelectedKeys={["home"]}
        style={{
          display: "flex",
          flex: 1,
          background: "transparent",
          borderBottom: "none",
          padding: 0,
          margin: 0,
        }}
      >
        <Menu.Item key="home">
          <Link to="/home">Home</Link>
        </Menu.Item>
        <Menu.Item key="donor">
          <Link to="/dashboard/donor">Donate</Link>
        </Menu.Item>
        <Menu.Item key="ngo">
          <Link to="/dashboard/ngo">NGO List</Link>
        </Menu.Item>
      </Menu>

      {/* Right Side Logout Button */}
      <div style={{ marginRight: "20px" }}>
        <Button danger onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </Header>
  );
};

export default Navbar;
