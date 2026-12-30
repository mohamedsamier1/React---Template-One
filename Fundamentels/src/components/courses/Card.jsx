// import { useState } from "react";
import { Link } from "react-router";
function CourseCard(props) {
  const {
    id,
    title: info = "Unknown",
    lessons = 0,
    price = 0,
    challanges = false,
    isSpecial,
    // discription,
  } = props;
  // const [isdecriptionVisible, setDescriptionVisible] = useState(false);
  return (
    <div className="course-card" id={`card-${id}`}>
      <h3>{info}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : `Lessons Count : ${lessons}`}
      </p>
      <div className="info">
        {price === 0 ? (
          <span className="free">Free</span>
        ) : (
          <span>{price} EGP</span>
        )}
        <span className="challanges">
          {challanges === false ? (
            "Course Has no Challenges"
          ) : (
            <a href="https://elzero.org/courses/reactjs/assignments/working-with-props">
              Challenges
            </a>
          )}
        </span>
      </div>
      <div className="description">
      {isSpecial ? <span className="special">Spesial</span> : null}

      <Link to={`/courses/${id}`} className="description-toggle">View Courses</Link>
      {/* {discription && (
        <button
          type="button"
          onClick={() => setDescriptionVisible(!isdecriptionVisible)}
        >
          {isdecriptionVisible ? "Hide Description" : "Show Description"}
        </button>
      )}
      {isdecriptionVisible && <p>{discription}</p>} */}
      </div>
    </div>
  );
}
export default CourseCard;
