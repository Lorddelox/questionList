import { createBrowserRouter } from "react-router";
import App from "./src/App";
import Page404 from "./src/pages/page404/404Page";
import QuestionPage from "./src/pages/questionPage/questionPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/question/:id",
        element: <QuestionPage />
    },
    {
        path: "*",
        element: <Page404 />
    },
]);


// TODO App чет подозрительно надо будет потом чекнуть