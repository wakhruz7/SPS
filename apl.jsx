import { useState, useEffect } from "react";

export default function Api() {
    const [endpoints, setEndpoints] = useState("");

    function onChange(text) {
        setEndpoints(text);
    }

    function getData() {
        fetch("https://jsonplaceholder.typicode.com/" + endpoints)
          .then(response => response.json())
          .then(json => console.log(json))
    }

    useEffect(() => {
        getData()
    }, [endpoints])

    return (
        <div className="flex gap-1 m-1">
            <button onClick={() => onChange("posts")}>Posts</button>
            <button onClick={() => onChange("comments")}>Comments</button>
            <button onClick={() => onChange("albums")}>Albums</button>
            <button onClick={() => onChange("photos")}>Photos</button>
            <button onClick={() => onChange("todos")}>Todos</button>
            <button onClick={() => onChange("users")}>Users</button>
        </div>
    )
}