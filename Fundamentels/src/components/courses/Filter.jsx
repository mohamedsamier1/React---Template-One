function CoursesFilter({
  searchcourse,
  setSearchCourse,
  typefilter,
  setTypeFilter,
  specialcourse,
  setSpecialcourse,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="courses-search">
      <label className="courses-search-label" htmlFor="user-name">
        Search Courses
      </label>
      <div className="courses-search-controls">
        <input
          className="courses-search-input"
          type="text"
          id="user-name"
          value={searchcourse}
          placeholder="Search Courses"
          onChange={(event) => setSearchCourse(event.target.value)}
        />
        <select
          className="courses-search-select"
          aria-label="Filter Courses By Price"
          value={typefilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="all">All Courses</option>
          <option value="free">Free Courses</option>
          <option value="paid"> Paid Courses</option>
        </select>
        <label className="courses-special-filter">
          <input
            type="checkbox"
            checked={specialcourse}
            onChange={(event) => setSpecialcourse(event.target.checked)}
          />
          special Courses
        </label>
        <div className="courses-sort">
          <select
            className="courses-search-select"
            aria-label="Sort Courses By Price"
            id="price-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="lowest">Show Lowest Price First</option>
            <option value="highest">Show Highest Price First</option>
          </select>
        </div>
        <button
          className="courses-reset"
          type="button"
          onClick={() => {
            setSearchCourse("");
            setTypeFilter("all");
            setSpecialcourse(false);
            setSortOrder("default");
          }}
          disabled={
            searchcourse === "" &&
            typefilter === "all" &&
            !specialcourse &&
            sortOrder === "default"
          }
        >
          Reset
        </button>
      </div>
    </div>
  );
}
export default CoursesFilter;
