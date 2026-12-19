
const architectureData = [
  {
    id: 1,
    tier: "Tier 01",
    icon: "R",
    name: "React.js",
    subtitle: "Client-Side Interface",
    description:
      "Declarative, component-driven UI architecture for building interactive user interfaces.",

    principles: [
      "Single-Page Application (SPA) architecture",
      "Reusable and modular components",
      "Custom hooks for state management",
      "Virtual DOM reconciliation",
    ],

    fileName: "react.specimen.jsx",
    language: "JAVASCRIPT · JSX",

    code: `import { useState, useEffect } from 'react';

export const useApplications = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/v1/applications')
      .then(res => res.json())
      .then(payload => {
        setData(payload);
        setLoading(false);
      });
  }, []);

  return { data, loading };
};`,
  },

  {
    id: 2,
    tier: "Tier 02",
    icon: "E",
    name: "Express.js",
    subtitle: "REST API & Middleware Layer",
    description:
      "Backend web framework used to build scalable REST APIs and handle server-side requests.",

    principles: [
      "RESTful API routing",
      "Middleware architecture",
      "Centralized error handling",
      "Controller-based application structure",
    ],

    fileName: "express.specimen.js",
    language: "JAVASCRIPT",

    code: `import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/v1/users', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Users fetched successfully',
    data: []
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});`,
  },

  {
    id: 3,
    tier: "Tier 03",
    icon: "N",
    name: "Node.js",
    subtitle: "Asynchronous JavaScript Runtime",
    description:
      "Server-side JavaScript runtime that executes JavaScript outside the browser.",

    principles: [
      "Event-driven architecture",
      "Non-blocking I/O operations",
      "Asynchronous request handling",
      "Modular application structure",
    ],

    fileName: "node.specimen.js",
    language: "JAVASCRIPT",

    code: `import fs from 'node:fs/promises';

const readApplicationData = async () => {
  try {
    const data = await fs.readFile(
      'data.json',
      'utf-8'
    );

    return JSON.parse(data);
  } catch (error) {
    console.error('Error:', error.message);
  }
};

readApplicationData();`,
  },

  {
    id: 4,
    tier: "Tier 04",
    icon: "M",
    name: "MongoDB",
    subtitle: "Document Database Store",
    description:
      "NoSQL document database designed to store flexible and scalable application data.",

    principles: [
      "Document-oriented data storage",
      "Flexible schema design",
      "Indexed database queries",
      "Efficient data retrieval",
    ],

    fileName: "mongo.specimen.js",
    language: "JAVASCRIPT",

    code: `import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  age: {
    type: Number
  }
});

const User = mongoose.model('User', userSchema);

export default User;`,
  },
];

export default architectureData;
