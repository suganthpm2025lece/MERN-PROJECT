
import { Navigate, Routes, Route } from "react-router-dom";
import AIChat from "./pages/AIChat";
import Dashboard from "./component/Dashboard";
import Parent from "./component/Parent";
import Counter from "./component/Counter";
import User from "./component/User";
import Course from "./component/Course";
import CourseDetails from "./component/CourseDetails";
import Student from "./component/Student";
import StudentDetails from "./component/StudentDetails";
import FileUpload from "./pages/FileUpload";

import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";


import Login from "./Auth/Login";
import Effect from "./Hooks/Effect";
import FetchApi from "./Hooks/FetchApi";
import Reducer from "./Hooks/Reducer";
import ErrorBoundray from "./component/ErrorBoundray";
import Todo from "./component/Todo";
import TodoApi from "./component/TodoApi";
import SocketEg from "./pages/SocketEg";

const App = () => {
  return (
    <Routes>
      {/* Default Route */}
      <Route path="/" element={<Navigate to="/dashboard/home" replace />} />
      <Route path="/aichat" element={<Navigate to="/dashboard/aichat" replace />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />}>

        <Route index element={<Navigate to="home" replace />} />

        <Route path="home" element={<Home name="Athira" />} />
        <Route path="about" element={<About name="Athira" />} />
        <Route path="contact" element={<Contact />} />

        <Route
          path="service"
          element={
            <ErrorBoundray>
              <Service />
            </ErrorBoundray>
          }
        />

        {/* AI Chat Route */}
        <Route path="aichat" element={<AIChat />} />

        <Route path="effect" element={<Effect />} />
        <Route path="login" element={<Login />} />
        <Route path="userdata" element={<FetchApi />} />
        <Route path="props" element={<Parent />} />
        <Route path="reducer" element={<Reducer />} />
        <Route path="user" element={<User />} />

        {/* Socket Route */}
        <Route path="socket" element={<SocketEg />} />

        <Route path="todo" element={<Todo />} />
        <Route path="todoapi" element={<TodoApi />} />
        <Route path="counter" element={<Counter />} />
        <Route path="fileupload" element={<FileUpload />} />

        {/* Course Routes */}
        <Route path="course" element={<Course />} />
        <Route path="course/:id" element={<CourseDetails />} />

        {/* Student Routes */}
        <Route path="student" element={<Student />}>
          <Route path=":id" element={<StudentDetails />} />
        </Route>

      </Route>

      {/* Invalid route */}
      <Route path="*" element={<h1>Page Not Found</h1>} />
    </Routes>
  );
};

export default App;
