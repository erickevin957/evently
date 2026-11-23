export function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") {
    return "";
  }

  let id =
    sessionStorage.getItem("evently_visitor_id") ||
    sessionStorage.getItem("envite_visitor_id");

  if (!id) {
    // Generate an alphanumeric ID <= 40 chars that matches ^[a-zA-Z0-9_-]{1,40}$
    id = "v_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
    sessionStorage.setItem("evently_visitor_id", id);
  } else if (!sessionStorage.getItem("evently_visitor_id")) {
    sessionStorage.setItem("evently_visitor_id", id);
  }

  return id;
}

