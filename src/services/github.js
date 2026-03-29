import axios from "axios";

const BASE = "https://api.github.com";

export const getUser = (username) => axios.get(`${BASE}/users/${username}`);


export const getRepos = (username) => axios.get(`${BASE}/users/${username}/repos?per_page=100&sort=updated`);

export const getEvents = (username) => 
    axios.get(`${BASE}/users/${username}/events/public?per_page=100`)
//getEvents is the key one for Consistency Score. It gives you the last 100 public actions (commits, PRs, etc.).
