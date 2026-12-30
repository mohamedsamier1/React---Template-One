import { useState } from "react";
import { Link, useParams } from "react-router";
import courses from "../data/courses";
import useDocumentTitle from "../hooks/useDocumentTitle";
function CourseDetails() {
  const { id } = useParams();
  const [enrolled, setEnrolled] = useState(false);

  const course = courses.find((item) => item.id === Number(id));
  const courseIndex = courses.findIndex((item) => item.id === Number(id));
  const prevCourse = courses[courseIndex - 1];
  const nextCourse = courses[courseIndex + 1];
    useDocumentTitle(course ? `${course.title} Course | Elzero Web School` : "Course Not Found | Elzero Web School");
  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>
        <p>The course you are looking for does not exist.</p>
        <Link to="/courses" className="back-btn">
          Back to Courses
        </Link>
      </div>
    );
  }

  const {
    title,
    lessons,
    discription = "Comprehensive course to build your skills step by step.",
    category = "Development",
    level = "All Levels",
    duration = "6h 30m",
    instructor = "Madi Academy",
    price = 0,
    isSpecial,
    challanges,
  } = course;

  const isFree = price === 0;

  return (
    <div className="course-details-page">
      <Link to="/courses" className="course-back-link">
        ← Back to Courses
      </Link>

      <section className="course-hero">
        <div className="course-badges">
          <span className="badge badge-primary">{category}</span>
          <span className="badge badge-neutral">{level}</span>
          {isSpecial && <span className="badge badge-special">Special</span>}
        </div>

        <h1>{title}</h1>
        <p className="course-subtitle">{discription}</p>

        <div className="course-meta">
          <span>👨‍🏫 {instructor}</span>
          <span>📚 {lessons} Lessons</span>
          <span>⏱️ {duration}</span>
          {challanges && <span>🏆 Includes Challenges</span>}
        </div>
      </section>

      <div className="course-layout">
        <div className="course-main">
          <section className="course-card">
            <h2>What you'll learn</h2>
            <ul className="learn-list">
              <li>Build real-world projects step by step</li>
              <li>Understand core concepts with clean practices</li>
              <li>Write maintainable and scalable code</li>
              <li>Apply everything in practical exercises</li>
            </ul>
          </section>

          <section className="course-card">
            <h2>Course Overview</h2>
            <p className="overview-text">
              This {title} course ({level}) includes{" "}
              <strong>{lessons} lessons</strong> across{" "}
              <strong>{duration}</strong> of structured content
              {challanges ? " along with hands-on coding challenges" : ""}.
            </p>
          </section>
        </div>

        <aside className="course-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-body">
              <div className={`course-price ${isFree ? "free" : ""}`}>
                {isFree ? "Free" : `${price} EGP`}
              </div>

              <button
                type="button"
                className={`enroll-btn ${enrolled ? "enrolled" : ""}`}
                onClick={() => setEnrolled(true)}
              >
                {enrolled ? "✓ Enrolled" : "Enroll Now"}
              </button>

              <ul className="sidebar-features">
                <li>✓ {lessons} structured lessons</li>
                <li>✓ {duration} total duration</li>
                {challanges && <li>✓ Practical challenges included</li>}
                <li>✓ Full lifetime access</li>
                <li>✓ Access on mobile and desktop</li>
                <li>✓ Certificate of completion</li>
              </ul>
            </div>
          </div>
        </aside>
        <nav className="course-pagination" aria-label="Course navigation">
          {prevCourse ? (
            <Link
              to={`/courses/${prevCourse.id}`}
              className="pagination-card prev"
            >
              <span className="pagination-label">← Previous Course</span>
              <span className="pagination-title">{prevCourse.title}</span>
            </Link>
          ) : (
            <span className="pagination-card prev disabled">
              <span className="pagination-label">← Previous Course</span>
              <span className="pagination-title">No Previous Course</span>
            </span>
          )}

          {nextCourse ? (
            <Link
              to={`/courses/${nextCourse.id}`}
              className="pagination-card next"
            >
              <span className="pagination-label">Next Course →</span>
              <span className="pagination-title">{nextCourse.title}</span>
            </Link>
          ) : (
            <span className="pagination-card next disabled">
              <span className="pagination-label">Next Course →</span>
              <span className="pagination-title">No Next Course</span>
            </span>
          )}
        </nav>
      </div>
    </div>
  );
}

export default CourseDetails;
