import { Outlet } from "react-router-dom";
import PageTransition from "../components/PageTransition";

export default function MainLayout() {
  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}
