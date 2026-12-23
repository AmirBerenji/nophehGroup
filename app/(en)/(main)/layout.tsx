import HomeFrame from "../../component/pages/HomeFrame";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HomeFrame>{children}</HomeFrame>;
}
