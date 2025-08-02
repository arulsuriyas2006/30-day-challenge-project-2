import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'

type Props ={
    mood:string,
    setMood:(val:string)=>void,
    onGenerate:()=>void,
    disabled:boolean
}

const Moodinput = ({mood,setMood,onGenerate,disabled}:Props) => {
  return (
    <div className='space-y-4'>
      <Input className='border-green-800' placeholder="how are you feel today? (happy,sad,angry...)" value={mood} onChange={(e)=>setMood(e.target.value)} disabled={disabled}/>
      <Button className='w-full' onClick={onGenerate} disabled={disabled}> Generate Mail Template</Button>
    </div>
  )
}

export default Moodinput
