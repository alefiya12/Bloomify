import Aheader from "./Aheader";
import Asidebar from "./Asidebar";
import Afooter from "./Afooter";

function Alayout({ children }) {
  return (
    <>
      <Aheader />

      <div className="d-flex">

        <Asidebar />

        <div
          className="flex-grow-1 p-4 bg-light"
          style={{
            minHeight: "100vh",
          }}
        >
          {children}
        </div>

      </div>

      <Afooter />
    </>
  );
}

export default Alayout;