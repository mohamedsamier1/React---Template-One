import { Outlet } from "react-router";
import Header from "./Header";
function SimpleLayout({isLoging}) {
  return (
    <>
      <Header isLoging={isLoging}/>
        <main>
          <Outlet/>
        </main>
    </>
  );
}
export default SimpleLayout;
