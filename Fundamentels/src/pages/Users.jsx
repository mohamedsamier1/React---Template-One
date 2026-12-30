import { useEffect, useState, useRef } from "react";
import "./users.css";
// import useDocumentTitle from "../hooks/useDocumentTitle";
import PageTitle from "../components/PageTitle";
function Users() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(10);
  const usersHeadingRef = useRef(null);
  // useDocumentTitle(`Users | Madi Web School`)
  useEffect(() => {
    fetch("https://fooapi.com/api/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed To Load Users");
        return res.json();
      })

      .then((data) => setUsers(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }, []);

  function scrollToUsersPageTop() {
    usersHeadingRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }
  const visibleUsers = users.slice(0, visibleCount);

  return (
    <>
      <div id="users-heading" ref={usersHeadingRef}>
        <PageTitle title="Users" description="Users Page" />
      </div>

      {isLoading && <p>Users Is Loading ...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && users.length === 0 && <p>No Users To Show</p>}

      <div className="users-grid">
        {visibleUsers.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="user-card-header">
              <h2 className="user-card-name">
                {user.name} {user.lastname}
              </h2>
            </div>
            <dl className="user-card-details">
              <div className="user-card-detail">
                <dt>Age</dt>
                <dd>{user.age}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Gender</dt>
                <dd>{user.gender}</dd>
              </div>
            </dl>
          </article>
        ))}

        {/* <a href="#users-heading">Scroll To Users Heading Element</a> */}
      </div>

      <div className="users-actions">
        <button
          className="users-scroll-button"
          type="button"
          onClick={scrollToUsersPageTop}
        >
          <span aria-hidden="true">↑</span>
          Scroll To Top Of The Page
        </button>
        {visibleCount < users.length && (
          <button
            type="button"
            onClick={() => {
              setVisibleCount(visibleCount + 10);
            }}>
              Show More
            </button>
        )}
      </div>
    </>
  );
}

export default Users;
