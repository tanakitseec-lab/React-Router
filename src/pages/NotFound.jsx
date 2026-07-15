import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ padding: 20 }}>
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <Link to="/">กลับหน้า Home</Link>
    </div>
  );
}

export default NotFound;