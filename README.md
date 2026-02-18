🚀 VectorShift Pipeline Builder – Technical Assessment
📌 Overview

This project is a node-based pipeline builder built using React (Frontend) and FastAPI (Backend).
Users can visually create workflows by dragging and connecting different nodes.

The system analyzes the pipeline structure and determines whether it forms a valid Directed Acyclic Graph (DAG).

🏗️ Architecture
🔹 Frontend

React

React Flow

Zustand (State Management)

🔹 Backend

FastAPI

Python

DAG cycle detection logic

✨ Features Implemented
✅ 1. Node Abstraction System

Created a reusable BaseNode component

All nodes (Input, Output, LLM, Text, etc.) extend this abstraction

Enables scalable and maintainable node creation

✅ 2. Additional Custom Nodes

Created 5 extra nodes to demonstrate flexibility:

Math Node

API Node

Image Node

Email Node

Filter Node

✅ 3. Dynamic Text Node

Auto-resizes as user types

Detects variables wrapped in {{variable}}

Automatically creates dynamic input handles

Example:

Hello {{name}} {{age}}


Creates input handles:

name

age

✅ 4. Backend Integration

On submit, frontend sends:

nodes

edges

Backend calculates:

number of nodes

number of edges

whether graph is DAG

Displays result in user-friendly alert

🔍 DAG Validation Logic

The backend:

Constructs adjacency list from edges

Uses DFS recursion stack to detect cycles

Returns:

{
  "num_nodes": int,
  "num_edges": int,
  "is_dag": boolean
}

🖥️ How to Run Locally
▶ Frontend
cd frontend
npm install
npm start

▶ Backend
cd backend
pip install fastapi uvicorn python-multipart
uvicorn main:app --reload

🎥 Demo

Submission includes:

Screen recording walkthrough

Explanation of architecture

Demonstration of functionality

👨‍💻 Author

Nikhil Yadav
Frontend-focused Full Stack Developer
