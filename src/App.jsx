import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Data from './assets/Data'
import Select from './assets/Select'
import Showdata from './assets/Showdata'
import Actions from './assets/Actions'

function App() {
  return (
    <>
      <div className="main d-flex justify-content-center align-items-center flex-column gap-4">
        <div id='mainBox' className="shadow rounded-4 p-3">
          <p className='fw-semibold'>
            Absensi Kehadiran Harian X-RPL
          </p>
          <Data />
        </div>
        <Showdata />
        <Actions/>
      </div>
    </>
  )
}

export default App
