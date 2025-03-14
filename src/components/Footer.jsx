import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="text-center py-3 bg-dark text-light">
      <p className="mb-0">
        All rights reserved © 2024{" "}
        <Link to="/" className="text-warning fw-bold text-decoration-none">
          Telawa & Zikr
        </Link>
      </p>
    </footer>
  );
};

export default Footer;
