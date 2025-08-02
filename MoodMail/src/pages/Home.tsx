import Moodinput from '@/components/Moodinput'
import Moodoutput from '@/components/Moodoutput'
import React,{useState} from 'react'

const Home = () => {

    const [mood,setMood]=useState("")
    const [subject,setSubject]=useState("")
    const [footer,setFooter]=useState("")
    const [generated,setGenerated]=useState(false)

    const  handleGenerate=()=>{
        const lower = mood.toLowerCase()
        if(lower.includes("happy")){
            setSubject("Feeling Great Today !")
            setFooter("Stay Awesome")
        }else if(lower.includes("sad")){
            setSubject("Just another tough day...")
            setFooter("Sending hugs your way")
        }else if(lower.includes("angry")){
            setSubject("Need to cool of...")
            setFooter("Deep breaths and calm vibes")
        }else{
            setSubject("Mood Mail")
            setFooter("Take care of yourself")
        }
        setGenerated(true)
    }

    const handleReset=()=>{
        setMood("")
        setSubject("")
        setFooter("")
        setGenerated(false)
    }
  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
      <h2 className='text-2xl font-bold text-gray-800'>MoodMail Generator</h2>
      {!generated ? (<Moodinput mood={mood} setMood={setMood} onGenerate={handleGenerate} disabled={generated}/>
      ):( <Moodoutput subject={subject} footer={footer} onReset={handleReset}/>)}
    </div>
  )
}

export default Home
