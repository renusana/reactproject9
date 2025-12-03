// Day 9 Miniprojects : React fragments


import React from "react";
import Fruit from "./components/Fruit";
import UserTable from "./components/UserTable";
import TaskList from "./components/TaskList";
import NumberList from "./components/NumberList";

export default function App() {
  return (
    <div className="App">
      <h2>Project 1</h2>
      <Fruit />
      <h2>Project 2</h2>
      <UserTable />
      <h2>Project 3</h2>
      <TaskList />
      <h2>Project 4</h2>
      <NumberList />
    </div>
  );
}



