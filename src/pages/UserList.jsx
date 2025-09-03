import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 6;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const filteredUsers = users.filter(
    user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / usersPerPage));
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);

  return (
    <div className="page">
      <section className="list-top">
        <div>
          <h2 className="page-title">Users</h2>
          <p className="page-sub">Search, filter, and inspect user details</p>
        </div>

        <div className="controls">
          <div className="search-wrap">
            <input
              className="search-input"
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
            <span className="search-anim" aria-hidden="true"></span>
          </div>
        </div>
      </section>

      <section className="cards-grid">
        {currentUsers.map(user => (
          <article key={user.id} className="user-card" tabIndex="0">
            <div className="card-top">
              <div className="avatar" aria-hidden="true">{user.name.split(" ").map(n => n[0]).slice(0,2).join("")}</div>
              <div className="meta">
                <Link to={`/users/${user.id}`} className="name-link">{user.name}</Link>
                <div className="muted">{user.email}</div>
              </div>
            </div>

            <div className="card-body">
              <div className="info">
                <strong>Company</strong>
                <div className="muted small">{user.company?.name}</div>
              </div>
              <div className="info">
                <strong>City</strong>
                <div className="muted small">{user.address?.city}</div>
              </div>
            </div>

            <div className="card-actions">
              <Link className="btn" to={`/users/${user.id}`}>View</Link>
            </div>
          </article>
        ))}
      </section>

      <section className="pagination-wrap">
        <div className="page-info">Page {currentPage} of {totalPages} • {filteredUsers.length} results</div>
        <div className="pagination">
          <button className="page-btn" onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>First</button>
          <button className="page-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Prev</button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`page-num ${currentPage === i + 1 ? "active" : ""}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Next</button>
          <button className="page-btn" onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>Last</button>
        </div>
      </section>
    </div>
  );
}

export default UserList;
