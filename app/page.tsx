import Task from "@/components/Task";

type TaskType = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const tasks: TaskType[] = [
    {
      id: 1,
      title: "Learn TypeScript",
      completed: false,
    },
    {
      id: 2,
      title: "Learn Next.js",
      completed: false,
    },
    {
      id: 3,
      title: "Build a project",
      completed: true,
    },
  ];

  return (
    <main>
      <h1>My Task Manager 📝</h1>

      {tasks.map((task) => (
        <Task
          key={task.id}
          title={task.title}
          completed={task.completed}
        />
      ))}
    </main>
  );
}