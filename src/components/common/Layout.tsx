import PageTransition from "./PageTransition";

function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageTransition>
      {children}
    </PageTransition>
  );
}

export default Layout;