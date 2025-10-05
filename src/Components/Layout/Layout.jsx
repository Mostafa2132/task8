import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <Outlet>{children}</Outlet>
    </>
  );
}
