import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Results } from "./pages/Results";
import { SuccessStories } from "./pages/SuccessStories";
import { Courses } from "./pages/Courses";
import { Gallery } from "./pages/Gallery";
import { Infrastructure } from "./pages/Infrastructure";
import { Testimonials } from "./pages/Testimonials";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "results", Component: Results },
      { path: "success-stories", Component: SuccessStories },
      { path: "courses", Component: Courses },
      { path: "gallery", Component: Gallery },
      { path: "infrastructure", Component: Infrastructure },
      { path: "testimonials", Component: Testimonials },
      { path: "faq", Component: FAQ },
      { path: "contact", Component: Contact },
    ],
  },
]);
