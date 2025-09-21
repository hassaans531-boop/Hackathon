import React from "react";
import { Card, Row, Col, Typography, Button } from "antd";
import { useNavigate } from "react-router-dom";

const { Title, Paragraph } = Typography;

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", margin: 0, padding: 0, fontFamily: "Arial, sans-serif" }}>
      {/* Hero Section */}
      <div
        style={{
          width: "100%",
          minHeight: "80vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          textAlign: "center",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: "40px",
            borderRadius: "12px",
            maxWidth: "700px",
          }}
        >
          <Title style={{ color: "#fff", fontSize: "3rem" }}>Welcome to Our NGO</Title>
          <Paragraph style={{ color: "#fff", fontSize: "1.2rem" }}>
            We help poor communities, provide aid in disaster zones, and ensure your donations
            are used transparently.
          </Paragraph>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate("/dashboard/Donor")}
          >
            Donate Now
          </Button>
        </div>
      </div>

      {/* What We Do Section */}
      <div style={{ padding: "60px 20px", backgroundColor: "#f0f2f5" }}>
        <Title level={2} style={{ textAlign: "center", marginBottom: "40px" }}>
          What We Do
        </Title>
        <Row gutter={[24, 24]} justify="center">
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              style={{ borderRadius: "12px" }}
              cover={
                <img
                  alt="help poor"
                  src="https://steemitimages.com/DQmYwer8h4PmaGkDPP5rHun3SCsLyYmutwfVZNBLYugF8DH/1.jpg"
                  style={{ borderRadius: "12px 12px 0 0", height: "200px", objectFit: "cover" }}
                />
              }
            >
              <Card.Meta
                title="Helping Poor People"
                description="Providing food, education, and essential supplies to underprivileged communities."
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              style={{ borderRadius: "12px" }}
              cover={
                <img
                  alt="disaster relief"
                  src="https://tse2.mm.bing.net/th/id/OIP.wXJ2o-OGFrOgXYPcehOIrQHaE8?pid=Api&h=220&P=0"
                  style={{ borderRadius: "12px 12px 0 0", height: "200px", objectFit: "cover" }}
                />
              }
            >
              <Card.Meta
                title="Disaster Relief"
                description="Supporting earthquake and flood victims with immediate aid and resources."
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              style={{ borderRadius: "12px" }}
              cover={
                <img
                  alt="transparency"
                  src="https://tse4.mm.bing.net/th/id/OIP.kaW88D6oDVja2o1-707f6AHaJQ?pid=Api&h=220&P=0"
                  style={{ borderRadius: "12px 12px 0 0", height: "200px", objectFit: "cover" }}
                />
              }
            >
              <Card.Meta
                title="Transparency"
                description="Ensuring every donation reaches the right hands without wastage."
              />
            </Card>
          </Col>
        </Row>
      </div>

      {/* Footer */}
      <footer
        style={{
          width: "100%",
          backgroundColor: "#001529",
          textAlign: "center",
          padding: "20px 0",
          color: "#fff",
        }}
      >
        © 2025 NGO App. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
