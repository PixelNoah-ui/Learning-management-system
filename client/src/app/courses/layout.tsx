import SearchFields from "./SerachFiled";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const collections = [
    {
      name: "Frontend Development",
      label: "frontend-development",
    },
    {
      name: "Backend Development",
      label: "backend-development",
    },
    {
      name: "UI/UX Design",
      label: "ui-ux-design",
    },
    {
      name: "Tailwind CSS",
      label: "tailwind-css",
    },
    {
      name: "Git & Version Control",
      label: "version-control",
    },
  ];

  return <SearchFields categorys={collections}>{children}</SearchFields>;
}
