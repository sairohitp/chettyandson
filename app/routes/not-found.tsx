import { data } from "react-router";

/** Any path no other route matches. Throwing renders the 404 view of the root error boundary. */
export function loader() {
  throw data(null, { status: 404, statusText: "Not Found" });
}

export default function NotFound() {
  return null;
}
