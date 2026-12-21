export default function Footer() {
  return (
    <footer className="sunnext-footer">
      <div>
        <h3>SunNext</h3>
        <p>Clean Energy. Smarter Living.</p>
      </div>

      <p>
        © {new Date().getFullYear()} SunNext.
        All rights reserved.
      </p>
    </footer>
  );
}