import { useParams } from "react-router-dom";

const courses = {
  1: {
    name: "JavaScript",
    description: "Learn JavaScript fundamentals.",
  },
  2: {
    name: "MERN Stack",
    description: "Learn MongoDB, Express, React and Node.js.",
  },
  3: {
    name: "Java",
    description: "Learn Java programming.",
  },
};

const CourseDetails = () => {
  const { courseId } = useParams();

  const course = courses[courseId];

  if (!course) {
    return <h2>Course Not Found</h2>;
  }

  return (
    <div>
      <h1>{course.name}</h1>
      <p>{course.description}</p>
    </div>
  );
};

export default CourseDetails;