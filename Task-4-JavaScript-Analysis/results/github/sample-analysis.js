// Local educational sample for jsluice testing

const apiBase = "https://example.com/api";

function getUser(id) {
    return fetch(apiBase + "/users/" + id);
}

const loginPath = "/api/login";
const dashboardPath = "/dashboard";

console.log("Sample JavaScript analysis");
