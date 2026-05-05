const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "#home",
  },
  {
    id: 2,
    name: "About",
    path: "#about",
  },
  {
    id: 3,
    name: "Skills",
    path: "#skills",
  },
  {
    id: 4,
    name: "Projects",
    path: "#projects",
  },
  {
    id: 5,
    name: "Bugs",
    path: "#bug-museum",
  },
  {
    id: 6,
    name: "Contact",
    path: "#contact",
  },
];

export default function Navbar() {
  return (
    <div className="navbar fixed top-0 left-0 z-50 bg-base-100/70 backdrop-blur-md border-b border-base-content/10 px-6">
      <div className="navbar-start">
        <a href="#home" className="text-xl font-bold">
          Bug<span className="text-info">To</span>Build
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.path}>{link.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end">
        <a href="#contact" className="btn btn-info btn-sm rounded-full">
          Let&apos;s Talk
        </a>
      </div>
    </div>
  );
}