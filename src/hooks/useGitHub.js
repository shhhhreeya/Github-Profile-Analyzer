import { useState } from "react";
import { getUser, getRepos, getEvents } from "../services/github";

export function useGitHub() {
    const [data,setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchProfile = async (username) => {
    setLoading(true);
    setError(null);
    try{
        const [user, repos, events] = await Promise.all([
            getUser(username),
            getRepos(username),
            getEvents(username),
        ]);
        setData({user : user.data, repos: repos.data, events: events.data,});
    }
    catch(err){
        
        setError("User not found!");
    }
    finally{
        setLoading(false);
    }
    };
    return {data, loading, error, fetchProfile};
}