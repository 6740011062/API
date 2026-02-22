'use client'
import { useEffect, useState } from "react"

interface DataItem {
  id: number;
}

const useFetch = <T extends DataItem>(url: string) => {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        const result = await res.json();
        setData(result);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchData();
  }, [url]);

  return data;
};

interface UserType {
  id: number;
  name: string;
}

const Users = () => {
  const url = "https://jsonplaceholder.typicode.com/users";
  const users = useFetch<UserType>(url);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

interface TodoType {
  id: number;
  title: string;
}

const Todos = () => {
  const url = "https://jsonplaceholder.typicode.com/todos";
  const todos = useFetch<TodoType>(url);

  return (
    <div>
      <h2>Todos</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
};

const IndexPage = () => {
  return (
    <div>
      <Users></Users>
      <Todos></Todos>
    </div>
  );
};

export default IndexPage;