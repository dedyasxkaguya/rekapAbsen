import React, { useEffect, useState } from 'react'

const Select = (props) => {
    const [array, setArray] = useState([])
    useEffect(() => {
        setArray(props.arr)
    }, [])
    return (
        <select name="" className='form-select p-2 rounded-2' id="" onChange={props.change}>
            <option value="default" selected hidden>{props.default}</option>
            {array.map((a) => {
                return (
                    <option value={a}>{a}</option>
                )
            })}
        </select>
        // <>
        //     <input type="text" name="murid" id="murid" list='muridList' className='form-control ' placeholder='Masukkan Nama'/>
        //     <datalist id='muridList'>
        //         {array.map((a) => {
        //             return (
        //                 <option value={a}>{a}</option>
        //             )
        //         })}
        //     </datalist>
        // </>
    )
}

export default Select