import React, { useState } from 'react'
import Somedata from './Somedata'

const Showdata = () => {
    // const [dataLocal,getLocal] = useState([])
    let allDate = []
    let lokal = localStorage.getItem("absensi")
    let objData
    if (lokal) {
        objData = JSON.parse(lokal)
        objData.forEach((d)=>{
            if(!allDate.includes(d.tanggal)){
                allDate.push(d.tanggal)
            }
        })
        console.log(allDate)
    } else {
        return (
            <p>Belum ada data</p>
        )
    }
    return (
        <div id='dataBox' className='p-4 rounded-4'>
            {
                allDate.map((d)=>{
                    return(
                        <Somedata tanggal={d}/>
                    )
                })
            }
        </div>
    )
}

export default Showdata