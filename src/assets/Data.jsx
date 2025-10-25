import React, { useEffect, useState } from 'react'
import Select from './Select'
import murid from '../assets/Data/Murid.json'

const Data = () => {
    let tanggal 
    let namaMurid 
    let keterangan
    let history = []
    if(localStorage.getItem("absensi")){
        history = JSON.parse(localStorage.getItem("absensi"))
        console.log("LocalStorage terdeteksi " , history)
    }
    const handleValue0 = (e) => {
        namaMurid = e.target.value
        console.log(namaMurid)
    }
    const handleValue1 = (e) => {
        keterangan = e.target.value
        console.log(keterangan)
    }

    useEffect(()=>{
        let d = new Date()
        let hari = d.getDate()
        let bulan = d.getMonth()
        let years = d.getFullYear()

        tanggal = `${hari}-${bulan}-${years}`
    },[])


    const handleSubmit = () => {
        let rObj = {}
        if(namaMurid && keterangan && tanggal){
            rObj = {
                nama:namaMurid,
                keterangan:keterangan,
                tanggal:tanggal
            }
        }else{
            console.log("Ada yang salah")
        }
        history.push(rObj)
        console.log(JSON.stringify(rObj))
        console.table(history)
        localStorage.setItem("absensi",JSON.stringify(history))
        navigation.reload()
    }
    let arrMurid = []
    let kondisi = ["Sakit", "Izin", "Alpha"]
    murid.forEach((data) => {
        arrMurid.push(data.nama)
    })
    return (
        <>
            <div className="d-flex gap-2 flex-column">
                <Select arr={arrMurid} default ="Pilih Murid" change={(e)=>handleValue0(e)}/>
                <Select arr={kondisi}  default ="Pilih Keterangan" change={(e)=>handleValue1(e)}/>
                <button type="button" className='btn btn-primary p-2 w-100 mt-2 shadow-sm' onClick={()=>handleSubmit()}>Kirim</button>
            </div>
        </>
    )
}

export default Data