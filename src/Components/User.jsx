import "./User.css";

export default function User() {
  return (
    <div className="user-card">
      <div className="user-avatar">👤</div>
      <div className="user-info">
        <span className="user-name">Dev User</span>
        <span className="user-email">dev@extensions.io</span>
      </div>
    </div>
  );
}