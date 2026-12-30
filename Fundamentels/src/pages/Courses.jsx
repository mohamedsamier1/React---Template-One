import "./courses.css";
import CourseCard from "../components/courses/Card";
import courses from "../data/courses";
import Stats from "../components/courses/Stats";
import CoursesFilter from "../components/courses/Filter";
// import useDocumentTitle from "../hooks/useDocumentTitle";
import useSessionStorage from "../hooks/useSessionStorage";
import PageTitle from "../components/PageTitle";
function Courses() {
  const [searchcourse, setSearchCourse] = useSessionStorage("coursesSearch","");
  const [typefilter, setTypeFilter] =  useSessionStorage("typeFilter","all");
  const [specialcourse, setSpecialcourse] = useSessionStorage("courseSpecial",false);
  const [sortOrder, setSortOrder] = useSessionStorage(
    "coursesOrder",
    "default",
  );
  const usedTheFilter =
    searchcourse != "" || typefilter != "all" || specialcourse;
  const allfilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(searchcourse.toLowerCase())) {
      return false;
    }
    if (typefilter === "free" && course.price !== 0) {
      return false;
    }
    if (typefilter === "paid" && course.price === 0) {
      return false;
    }
    if (specialcourse && !course.isSpecial) {
      return false;
    }
    return true;
  });
  // useDocumentTitle("Courses | Elzero Web School");
  if (sortOrder === "lowest") {
    allfilteredCourses.sort((a, b) => {
      return (a.price ?? 0) - (b.price ?? 0);
    });
  }
  if (sortOrder === "highest") {
    allfilteredCourses.sort((a, b) => {
      return (b.price ?? 0) - (a.price ?? 0);
    });
  }
  return (
    <>
      <PageTitle title="Courses" description="Courses Page" />
      <Stats courses={allfilteredCourses} />
      <CoursesFilter
        searchcourse={searchcourse}
        setSearchCourse={setSearchCourse}
        typefilter={typefilter}
        setTypeFilter={setTypeFilter}
        specialcourse={specialcourse}
        setSpecialcourse={setSpecialcourse}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      {usedTheFilter && allfilteredCourses.length != 0 && (
        <p>
          Showing {allfilteredCourses.length} From {courses.length}
        </p>
      )}
      {allfilteredCourses.length === 0 && (
        <p className="courses-empty">No Courses To Show</p>
      )}
      <div className="courses" id="courses">
        {allfilteredCourses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </>
  );
}

export default Courses;
