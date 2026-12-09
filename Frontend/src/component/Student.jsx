import { Link, Outlet } from "react-router-dom";

const students = [
  { SId: 1, StudentName: "Athi" },
  { SId: 2, StudentName: "Aishu" },
  { SId: 3, StudentName: "Kamal" },
];

const Student = () => {
  return (
    <div>
      <h1>Students</h1>

      {students.map((student) => (
        <p key={student.SId}>
          <Link to={`/dashboard/student/${student.SId}`}>
            {student.StudentName}
          </Link>
        </p>
      ))}

      <Outlet />
    </div>
  );
};

export default Student;