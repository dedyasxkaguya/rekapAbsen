import React, { useState } from 'react'
import Button from './Button'

const Actions = () => {
  // const [nama, setNama] = useState("")
  // let inpoet = ""
  const delData = () => {
    swal.fire({
      icon: "question",
      text: "Are you sure",
      showCancelButton: true,
      cancelButtonColor: "#da4f4a    ",
      confirmButtonText: "Yes i sure ah ah ah",
      confirmButtonColor: "	#5ab75c"


    }).then(response => {
      if (response.isConfirmed) {
        localStorage.setItem("absensi", "")
        navigation.reload()
      } else {
        return
      }
    })
  }
  const copyData = () => {
    const content = document.getElementById("dataBox")
    if(content){
      console.log(content.textContent)
      navigator.clipboard.writeText(content.textContent)
    }else{
      console.log("Kosong")
    }
  }

  // const tambahData = () => {
  //   swal.fire({
  //     icon: "question",
  //     text: "Mau nambah apa?",
  //     showCancelButton: true,

  //   }).then(response => {
  //     if (response.isConfirmed) {
  //       inpoet = prompt("Masukkan nama murid\n")
  //       const uncul = document.getElementById("muncul")
  //       setNama(inpoet)
  //       uncul.innerHTML += `Dengan nama ${inpoet} sudah ditambahkan! <br/>`
  //     } else {
  //       return
  //     }
  //   })
  // }
  return (
    <>
      <div className="d-flex gap-4">
        <Button text="Copy All Data" className="primary" icon="clipboard" func={()=>copyData()}/>
        <Button text="Delete All Data" className="outline-danger" icon="trash" func={() => delData()} />
      </div>
    </>
  )
}

export default Actions