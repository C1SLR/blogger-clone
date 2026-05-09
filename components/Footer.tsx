export default function Footer() {
  const footerColumns = [
    {
      title: "Help",
      links: ["Help Center", "Help Forum", "Video Tutorials", "Contact Support"],
    },
    {
      title: "Community",
      links: ["Blogger Buzz", "User Groups", "Blog Directory", "Case Studies"],
    },
    {
      title: "Developer",
      links: ["Blogger API", "Developer Docs", "Open Source", "Release Notes"],
    },
  ];

  return (
    <footer className="border-t border-zinc-200 bg-[#F8F9FA]">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-zinc-700">{column.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-500">
                {column.links.map((link) => (
                  <li key={link}>
                    <a className="transition hover:text-zinc-700" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-zinc-200 pt-5 text-sm text-zinc-400">
          © {new Date().getFullYear()} Blogger
        </p>
      </div>
    </footer>
  );
}
