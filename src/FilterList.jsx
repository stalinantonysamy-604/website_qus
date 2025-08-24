import { useState } from "react";


const FilterList = () => {
    const data = ["Apple", "Orange", "Banana", "Mango"];

    const [search, setSearch] = useState("");

    const filteredData = data.filter(item => 
        item.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <input type="text" placeholder="type something" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} />

            <ul>
                 {
                    filteredData.map((item, index)=> (
                        <li key={index}>{item}</li>
                    ))
                 }
            </ul>
        </div>
    )
}

export default FilterList
