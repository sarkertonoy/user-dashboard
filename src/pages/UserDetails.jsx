import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoaded(true);
      });
  }, [id]);

  if (!loaded) {
    return <div className="loading-ghost"><div className="pulse-dot"></div><div>Loading user...</div></div>;
  }

  if (!user) {
    return <div className="empty">User not found</div>;
  }

  return (
    <div className="details-page">
      <div className="details-header">
        <div className="big-avatar">{user.name.split(" ").map(n => n[0]).slice(0,2).join("")}</div>
        <div>
          <h2 className="details-name">{user.name}</h2>
          <div className="muted">{user.email} • {user.phone}</div>
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-card elevated">
          <h3>Contact</h3>
          <div className="muted small">{user.website}</div>
          <div className="muted small">{user.phone}</div>
        </div>

        <div className="detail-card elevated">
          <h3>Address</h3>
          <div className="muted small">{user.address.street}, {user.address.suite}</div>
          <div className="muted small">{user.address.city} {user.address.zipcode}</div>
        </div>

        <div className="detail-card elevated wide">
          <h3>Company</h3>
          <div className="muted small">{user.company.name}</div>
          <div className="muted small">{user.company.catchPhrase}</div>
        </div>
      </div>

      <div className="details-actions">
        <Link to="/" className="ghost-btn">← Back</Link>
        <a className="btn" href={`mailto:${user.email}`}>Email</a>
      </div>
    </div>
  );
}

export default UserDetails;
