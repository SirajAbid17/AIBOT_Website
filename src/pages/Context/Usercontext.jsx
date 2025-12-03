import React, { createContext, useState } from 'react'

export const datacontext = createContext()

export default function Usercontext({ children }) {
  const [startRes, setStart] = useState(false)
  const [popup, setpop] = useState(false)
  const [input, setinput] = useState("")
  const [feature, setfeature] = useState('chat')
  const [showresult, setshowresult] = useState("")
  const [conversation, setConversation] = useState([]) 
  const [user, setUser] = useState({
    data: null,
    mime_type: null,
    imgUrl: null
  })
  const [prevUser, setPrevUser] = useState({
    data: null,
    mime_type: null,
    prompt: null,
    imgUrl: null
  })

  const value = {
    startRes, setStart,
    popup, setpop,
    input, setinput,
    feature, setfeature,
    showresult, setshowresult,
    conversation, setConversation, 
    user, setUser,
    prevUser, setPrevUser
  }
  
  return (
    <datacontext.Provider value={value}>
      {children}
    </datacontext.Provider>
  )
}