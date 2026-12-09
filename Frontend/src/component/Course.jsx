import { useNavigate } from "react-router-dom";

const Course = () => {
  const navigate = useNavigate();

  const courseList = [
    { cId: 1, courseName: "JavaScript" },
    { cId: 2, courseName: "MERN Stack" },
    { cId: 3, courseName: "Java" },
  ];

  return (
    <div>
      <h1>Our Courses</h1>

      {courseList.map((course) => (
        <button
          key={course.cId}
          onClick={() =>
            navigate(`/dashboard/course/${course.cId}`)
          }
        >
          {course.courseName}
        </button>
      ))}
    </div>
  );
};

export default Course;