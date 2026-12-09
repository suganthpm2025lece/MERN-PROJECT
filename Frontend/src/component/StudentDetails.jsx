import { useParams, Link } from "react-router-dom";

const students = [
  { SId: 1, StudentName: "Athi", Course: "JavaScript" },
  { SId: 2, StudentName: "Aishu", Course: "MERN" },
  { SId: 3, StudentName: "Kamal", Course: "Java" },
];

const StudentDetails = () => {
  const { id } = useParams();

  const student = students.find(
    (s) => String(s.SId) === id
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div>
      <h1>Student Details</h1>
      <h2>Name: {student.StudentName}</h2>
      <p>ID: {student.SId}</p>
      <p>Course: {student.Course}</p>

      <Link to="/dashboard/student">Back to Students</Link>
    </div>
  );
};

export default StudentDetails;