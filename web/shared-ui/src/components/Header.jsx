export default function Header({
  brandName = "SunNext",
  navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" }
  ],
  ctaLabel = "Get a Quote",
  ctaHref = "/#enquiry"
}) {
  return (
    <header className="sunnext-header">
      <a href="/" className="sunnext-logo">
        ☀ {brandName}
      </a>

      <nav className="sunnext-nav">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a href={ctaHref} className="sunnext-header-cta">
        {ctaLabel}
      </a>
    </header>
  );
}