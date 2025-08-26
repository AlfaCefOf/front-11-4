import React, { useEffect, useState } from "react";
import { Divider, Radio, Table, Input, Button, Flex } from "antd";
import { UserOutlined } from "@ant-design/icons";

const columns = [
  {
    title: "Name",
    dataIndex: "name",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Age",
    dataIndex: "age",
  },
  {
    title: "Address",
    dataIndex: "address",
  },
];

const App = () => {
  const [selectionType, setSelectionType] = useState("checkbox");
  const [data, setData] = useState([]);

  // стейты для формы
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");

  // Загружаем данные из JSON Server
  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  // Добавление пользователя
  const handleAddUser = async () => {
    if (!name || !age || !address) return alert("Enter info");

    const newUser = { name, age: Number(age), address };

    await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    // обновляем список
    const res = await fetch("http://localhost:3001/users");
    const updatedData = await res.json();
    setData(updatedData);

    // очищаем форму
    setName("");
    setAge("");
    setAddress("");
  };

  return (
    <div style={{ padding: 20 }}>
      <Radio.Group
        onChange={(e) => setSelectionType(e.target.value)}
        value={selectionType}
      >
        <Radio value="checkbox">Checkbox</Radio>
        <Radio value="radio">Radio</Radio>
      </Radio.Group>
      <Divider />

      {/* Таблица */}
      <Table
        rowSelection={{
          type: selectionType,
        }}
        columns={columns}
        dataSource={data.map((item) => ({ ...item, key: item.id }))}
      />

      {/* Форма */}
      <Input
        placeholder="Enter your name"
        prefix={<UserOutlined />}
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginTop: 10 }}
      />
      <Input
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={{ marginTop: 10 }}
      />
      <Input
        placeholder="Enter your address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{ marginTop: 10 }}
      />

      <Flex gap="small" wrap style={{ marginTop: 10 }}>
        <Button type="primary" onClick={handleAddUser}>
          Add User
        </Button>
      </Flex>
    </div>
  );
};

export default App;
