import { Navigate } from "react-router-dom";

export default function SectionRouteRedirect({ sectionId }) {
  return <Navigate to={`/#${sectionId}`} replace />;
}
