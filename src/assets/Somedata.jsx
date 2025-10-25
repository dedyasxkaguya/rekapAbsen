import React from 'react'

const Somedata = (props) => {
    let key = 0
    const lokal = localStorage.getItem("absensi")
    let objData
    if (lokal) {
        objData = JSON.parse(lokal)
        console.log(objData)
    } else {
        return (
            <p>Belum ada data</p>
        )
    }
    const handleCopy = (e) => {
        if (e.target.className.includes("list")) {
            console.log(e.target.textContent)
        } else if (e.target.className.includes("childName") || e.target.className.includes("popup")) {
            const nama = e.target.parentElement.textContent.split("|")
            const tanggal = e.target.parentElement.parentElement.querySelector(".tanggalBox").textContent

            const text = `Absensi Kehadiran X-RPl ${tanggal} \n${nama.map((n) => { return `\n-${n}` })}`
            console.log(text)
            navigator.clipboard.writeText(text)
            swal.fire({
                icon:"success",
                title:"Berhasil copy ke clipboard"
            })
        } else {
            console.log(e.target.className)
        }
    }
    return (
        <>
            <div className="listBox p-4 shadow-lg my-2 rounded-4" onClick={(e) => { handleCopy(e) }}>
                <p className='tanggalBox m-0'>{props.tanggal}</p>
                <br />
                <ol className='list'>
                    {
                        objData.map((a) => {
                            if (a.tanggal == props.tanggal) {
                                return (
                                    <li className='childName' id={key}>{a.nama} ({a.keterangan}) |</li>
                                )
                            }
                        })
                    }
                </ol>
            </div>
        </>
    )
}

export default Somedata