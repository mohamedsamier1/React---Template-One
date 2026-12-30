import useAuth from "../hooks/useAuth";
import "./login.css";
// import useDocumentTitle from "../hooks/useDocumentTitle";
import PageTitle from "../components/PageTitle";
function Profile() {
  const { isLoging } = useAuth();
  // useDocumentTitle(`Profile | Madi Web School`)
  return (
    <>
      <PageTitle title={`${isLoging.name} Profile`} description={`Hello ${isLoging.name}`}/>
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {isLoging.name}</h1>
            <p>You Have Been Logged In</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default Profile;
