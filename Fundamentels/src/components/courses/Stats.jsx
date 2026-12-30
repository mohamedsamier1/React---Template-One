// import { useEffect } from "react";
function Stats({courses}) {
  const totalCourses = courses.length;
  // useEffect(()=>{
  //   document.title = `Totla (${totalCourses})`
  // },[totalCourses])
  const freeCourses = courses.filter((course)=>
  (course.price ?? 0) === 0).length;
  const PaidCourses = courses.filter((course)=>
  course.price > 0).length;
  const specialCourses = courses.filter((course) => course.isSpecial).length;
  return(
    <div className="courses-stats">
      <div> <span>{totalCourses}</span> <p>Total Courses</p> </div>
      <div> <span>{PaidCourses}</span> <p>Paid Courses</p> </div>
      <div> <span>{freeCourses}</span> <p>Free Courses</p> </div>
      <div> <span>{specialCourses}</span> <p>Special Courses</p> </div>
      
    </div>
  )
}
export default Stats;