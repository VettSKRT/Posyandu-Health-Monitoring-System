import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Dashboard } from "./components/Dashboard";
import { PatientList } from "./components/PatientList";
import { PatientDetail } from "./components/PatientDetail";
import { AddPatient } from "./components/AddPatient";
import { GrowthMonitoring } from "./components/GrowthMonitoring";
import { Screening } from "./components/Screening";
import { Reports } from "./components/Reports";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "patients", Component: PatientList },
      { path: "patients/add", Component: AddPatient },
      { path: "patients/:id", Component: PatientDetail },
      { path: "monitoring", Component: GrowthMonitoring },
      { path: "screening", Component: Screening },
      { path: "reports", Component: Reports },
      { path: "*", Component: NotFound },
    ],
  },
]);
