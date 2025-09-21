import React, { useState } from "react";
import { Card, List, Typography, Button, Row, Col, Modal, Form, Input, InputNumber, message } from "antd";

const { Title } = Typography;

const DashboardDonor = () => {
  const [donations, setDonations] = useState([
    { id: 1, campaign: "Food for All", amount: 200 },
    { id: 2, campaign: "Books for Kids", amount: 100 },
  ]);

  const [campaigns] = useState([
    { id: 1, title: "Food for All" },
    { id: 2, title: "Books for Kids" },
    { id: 3, title: "Medical Aid" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [form] = Form.useForm();

  // Open modal for selected campaign
  const openDonationModal = (campaign) => {
    setSelectedCampaign(campaign);
    setIsModalOpen(true);
  };

  // Handle form submit
  const handleDonate = (values) => {
    const newDonation = {
      id: donations.length + 1,
      campaign: selectedCampaign.title,
      amount: values.amount,
    };
    setDonations([...donations, newDonation]);
    message.success("Donation successful!");
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <div style={{ padding: "30px" }}>
      <Row gutter={[24, 24]}>
        {/* My Donations */}
        <Col xs={24} md={12}>
          <Card
            title={<Title level={4} style={{ margin: 0 }}>My Donations</Title>}
            bordered={false}
            style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
          >
            <List
              dataSource={donations}
              renderItem={(item) => (
                <List.Item style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{item.campaign}</span>
                  <strong>${item.amount}</strong>
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* Available Campaigns */}
        <Col xs={24} md={12}>
          <Card
            title={<Title level={4} style={{ margin: 0 }}>Available Campaigns</Title>}
            bordered={false}
            style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
          >
            <List
              dataSource={campaigns}
              renderItem={(item) => (
                <List.Item
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <span>{item.title}</span>
                  <Button type="primary" onClick={() => openDonationModal(item)}>Donate</Button>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* Donation Form Modal */}
      <Modal
        title={`Donate to ${selectedCampaign ? selectedCampaign.title : ""}`}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleDonate}>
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

          <Form.Item
            name="message"
            label="Message (Optional)"
          >
            <Input.TextArea rows={3} />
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

export default DashboardDonor;
