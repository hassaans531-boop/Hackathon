import React, { useState } from "react";
import {
  Card,
  List,
  Typography,
  Button,
  Row,
  Col,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Progress,
  message,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;

const DashboardNgo = () => {
  const [campaigns, setCampaigns] = useState([
    { id: 1, title: "Food for All", category: "Health", goal: 1000, raised: 300 },
    { id: 2, title: "Books for Kids", category: "Education", goal: 500, raised: 150 },
  ]);

  const [donations, setDonations] = useState([]); // Track all donations
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const [form] = Form.useForm();
  const [donationForm] = Form.useForm();

  // Create Campaign
  const handleCreateCampaign = (values) => {
    const newCampaign = {
      id: campaigns.length + 1,
      title: values.title,
      category: values.category,
      goal: values.goal,
      raised: 0,
    };
    setCampaigns([...campaigns, newCampaign]);
    message.success("Campaign created successfully!");
    setIsCreateModalOpen(false);
    form.resetFields();
  };

  // Open donation modal
  const openDonateModal = (campaign) => {
    setSelectedCampaign(campaign);
    setIsDonateModalOpen(true);
  };

  // Handle donation
  const handleDonate = (values) => {
    // Update campaign raised amount
    const updatedCampaigns = campaigns.map((c) =>
      c.id === selectedCampaign.id ? { ...c, raised: c.raised + values.amount } : c
    );
    setCampaigns(updatedCampaigns);

    // Add to donation list
    setDonations([
      ...donations,
      {
        campaign: selectedCampaign.title,
        name: values.name,
        email: values.email,
        amount: values.amount,
      },
    ]);

    message.success(`Donated $${values.amount} to ${selectedCampaign.title}`);
    setIsDonateModalOpen(false);
    donationForm.resetFields();
  };

  const totalRaised = campaigns.reduce((acc, c) => acc + c.raised, 0);
  const totalGoal = campaigns.reduce((acc, c) => acc + c.goal, 0);

  return (
    <div style={{ padding: "30px", background: "#f0f2f5", minHeight: "100vh" }}>
      <Title level={2} style={{ marginBottom: 30 }}>
        NGO Dashboard
      </Title>

      {/* Statistics */}
      <Row gutter={20} style={{ marginBottom: 30 }}>
        <Col span={8}>
          <Card hoverable>
            <Title level={4}>Total Campaigns</Title>
            <Text strong style={{ fontSize: 24 }}>
              {campaigns.length}
            </Text>
          </Card>
        </Col>
        <Col span={8}>
          <Card hoverable>
            <Title level={4}>Total Raised</Title>
            <Text strong style={{ fontSize: 24 }}>${totalRaised}</Text>
          </Card>
        </Col>
        <Col span={8}>
          <Card hoverable>
            <Title level={4}>Total Goal</Title>
            <Text strong style={{ fontSize: 24 }}>${totalGoal}</Text>
          </Card>
        </Col>
      </Row>

      {/* Campaign Cards */}
      <Row gutter={[20, 20]}>
        {campaigns.map((campaign) => (
          <Col xs={24} sm={12} md={8} key={campaign.id}>
            <Card
              hoverable
              title={campaign.title}
              extra={<Text type="secondary">{campaign.category}</Text>}
              style={{ borderRadius: 10 }}
            >
              <Text>Goal: ${campaign.goal}</Text>
              <br />
              <Text>Raised: ${campaign.raised}</Text>
              <Progress
                percent={Math.min((campaign.raised / campaign.goal) * 100, 100)}
                status="active"
                style={{ marginTop: 10 }}
              />
              <Button
                type="primary"
                block
                style={{ marginTop: 15 }}
                onClick={() => openDonateModal(campaign)}
              >
                Donate
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Donations List */}
      <Card title="All Donations" style={{ marginTop: 30, borderRadius: 10 }}>
        {donations.length === 0 ? (
          <Text>No donations yet.</Text>
        ) : (
          <List
            dataSource={donations}
            renderItem={(item, index) => (
              <List.Item
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <span>
                  {index + 1}. {item.name} ({item.email}) → {item.campaign}
                </span>
                <Text strong>${item.amount}</Text>
              </List.Item>
            )}
          />
        )}
      </Card>

      {/* Create Campaign Button */}
      <Button
        type="dashed"
        icon={<PlusOutlined />}
        style={{ marginTop: 30, width: "100%", padding: "10px 0" }}
        onClick={() => setIsCreateModalOpen(true)}
      >
        Create New Campaign
      </Button>

      {/* Create Campaign Modal */}
      <Modal
        title="Create Campaign"
        open={isCreateModalOpen}
        onCancel={() => setIsCreateModalOpen(false)}
        footer={null}
        centered
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleCreateCampaign}>
          <Form.Item
            name="title"
            label="Campaign Title"
            rules={[{ required: true, message: "Please enter campaign title" }]}
          >
            <Input placeholder="Enter campaign title" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "Please enter description" }]}
          >
            <Input.TextArea rows={3} placeholder="Describe the campaign" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: "Please select category" }]}
          >
            <Select placeholder="Select category">
              <Option value="Health">Health</Option>
              <Option value="Education">Education</Option>
              <Option value="Disaster Relief">Disaster Relief</Option>
              <Option value="Others">Others</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="goal"
            label="Goal Amount ($)"
            rules={[{ required: true, message: "Please enter goal amount" }]}
          >
            <InputNumber min={1} style={{ width: "100%" }} placeholder="Enter goal amount" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Create Campaign
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* Donate Modal */}
      <Modal
        title={selectedCampaign ? `Donate to ${selectedCampaign.title}` : "Donate"}
        open={isDonateModalOpen}
        onCancel={() => setIsDonateModalOpen(false)}
        footer={null}
        centered
        destroyOnClose
      >
        <Form form={donationForm} layout="vertical" onFinish={handleDonate}>
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="amount"
            label="Donation Amount"
            rules={[{ required: true, message: "Please enter donation amount" }]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Donate
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DashboardNgo;
