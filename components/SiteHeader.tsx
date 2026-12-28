import Navbar from "./Navbar";
import { programPath, programs } from "@/constants/programs";

/** Passes only the program names and links to the browser, not every photo. */
const SiteHeader = () => (
  <Navbar programs={programs.map((program) => ({ title: program.title, href: programPath(program) }))} />
);

export default SiteHeader;
