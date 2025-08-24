import { useEffect, useState } from "react"
import axios from "axios"

const ApiList = () => {

    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");

 useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/posts")
            const newFilter = response.data.filter(item => item.id <= 10)
            setData(newFilter);
            console.log(response.data);
        }
        catch (err) {
            console.log(err)
        }
    }
 
        fetchData();
    }, [])

    const filteredData = data.filter(
        item => item.title.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>

            <div>
                <input type="text" placeholder="type something"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div>
                {
                    filteredData.map((item, index) => (
                        <li key={index}> {item.id} {item.title} </li>
                    ))
                }
            </div>
        </div>
    )
}

export default ApiList
