import { useState, useEffect } from 'react';    

const FetchData = () => {
    const [data, setData] = useState(null)
    useEffect(() => {
        setTimeout(() => {
            setData("Data berhasil diambil dari API")
        }, 2000)
    }, [])
    return (
    <div>
        <span>{data ?? "Loading..."}</span>
    </div>
    )
}

export default FetchData;