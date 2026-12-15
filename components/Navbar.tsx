const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-18 max-w-page items-center justify-between gap-4 px-8">
        <a href="#" className="flex items-center gap-3 text-lg font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent text-[15px] text-page">
            AC
          </span>
          Ashish Chodankar
        </a>

        <nav aria-label="Main" className="flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-[10px] border border-line-strong px-4.5 py-3 text-accent transition-colors hover:border-accent hover:bg-accent hover:text-page"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
