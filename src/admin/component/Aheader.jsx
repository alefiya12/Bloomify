function Aheader() {
  return (
    <header
      className="bg-dark text-white px-4 py-3 d-flex justify-content-between align-items-center"
    >
      <h4 className="m-0">
        🌹 Bloomify Admin Panel
      </h4>

      <div>
        <span className="me-3">
          Welcome Admin
        </span>

        <button className="btn btn-danger btn-sm">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Aheader;