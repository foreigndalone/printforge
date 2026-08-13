import AboutMissionPage from './mission/page'
export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    {children}
    <AboutMissionPage/>
    </>
  );
}