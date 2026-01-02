import HomePage from "../../pages/home/HomePage.jsx";
import DetailPage from "../../pages/detail/DetailPage.jsx";

export const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/movie/:id", element: <DetailPage /> },
];
