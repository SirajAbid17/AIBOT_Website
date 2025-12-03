import React, { useContext } from 'react'
import { RiImageAiFill } from "react-icons/ri";
import { RiImageAddFill } from "react-icons/ri";
import { FaPlus } from "react-icons/fa6";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { FaArrowUp } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { datacontext } from './Context/Usercontext';
import { FaSearch } from "react-icons/fa";
import Chat from './Chat';
import { generateresponse } from '../gemini';
import { Link } from 'react-router-dom';

export default function Home() {
  let {
    startRes,setStart,
    popup,setpop,
    input,setinput,
    feature,setfeature,
    showresult,setshowresult,
    user, setUser,
    prevUser, setPrevUser
  }=useContext(datacontext)

  async function handlesubmit(e) {
    e.preventDefault()
    if(!input.trim()) return;
    
    setStart(true)
    setshowresult("Loading please Wait😊😊...")
    
    
    setPrevUser({
      ...prevUser,
      data: user.data,
      mime_type: user.mime_type,
      imgUrl: user.imgUrl,
      prompt: input
    })
    
    
    setinput("")
    
   
    let result = await generateresponse(user, input)
    
    setshowresult(result)
    
    setUser({
      data: null,
      mime_type: null,
      imgUrl: null
    })
  }

  function HandelIMG(e){
    setfeature('upimg')
    let file = e.target.files[0]
    
    if (!file) return;
    
    let reader = new FileReader()
    reader.onload = (event) => {
      let base64 = event.target.result.split(',')[1]
      setUser({
        data: base64,
        mime_type: file.type,
        imgUrl: `data:${file.type};base64,${base64}`
      })
    }
    reader.readAsDataURL(file)
  }

  return (
    <>
      <div className="home">
        <nav>
            <div className="logo">
              <Link to={'/'}> 
                <h1 className='vbf'><span className='span1'>SK</span> AI Bot</h1> 
              </Link>
              <div className='nj'> 
                <a className='fg' href="https://www.linkedin.com/in/siraj-abid-0b9124340/" target='_blank' rel="noreferrer"> 
                  <FaLinkedin />
                </a>  
              </div>  
            </div> 
        </nav>
        
        <input type="file" accept='image/*' hidden id='inputimg' onChange={HandelIMG}/>
        
        {!startRes ? (
          <div className="hero">
            <span id='bn'>What can I Help with...?</span>
            <div className="cate">
                <div className="upImg" onClick={() => {
                  document.getElementById('inputimg').click()
                }}>
                  <RiImageAddFill />
                  <span>Upload Image</span>
                </div>
                <div className="genImg" onClick={() => { setfeature('genImg') }}>
                  <a className='mk' href="https://www.seaart.ai/" target='_blank' rel="noreferrer">  
                    <RiImageAiFill />
                    <span>Generate Image</span>
                  </a>
                </div>
                <div className="chat" onClick={() => { setfeature('chat') }}>
                  <IoChatbubbleEllipsesOutline />
                  <span>Let's Chat</span>
                </div>
            </div>
          </div>
        ) : (
          <Chat/>
        )}

        <form className="inputbox" onSubmit={handlesubmit}>
          {popup && (
            <div className="popup">
              <div className="selectup" onClick={() => {
                document.getElementById('inputimg').click()
                setpop(false)
              }}>
                <RiImageAddFill />
                <span>Upload Image</span>
              </div>
              <div className="selectgen" onClick={() => {
                setfeature('genImg')
                setpop(false)
              }}>
                <a className='mk' href="https://www.seaart.ai/" target='_blank' rel="noreferrer">  
                  <RiImageAiFill />
                  <span>Generate Image</span>
                </a>
              </div>  
            </div>
          )}
        
          <div id='add' onClick={() => {
            setpop(prev => !prev)
          }}>
            {feature === "genImg" ? <RiImageAiFill className='slc'/> : <FaPlus />}
          </div>
          
          <input 
            type="text" 
            placeholder='Ask Something...' 
            onChange={(e) => setinput(e.target.value)} 
            value={input}
          />
          
          {input ? (
            <button type="submit" id='submit'>
              <FaArrowUp />
            </button>
          ) : (
            <div id='submit'><FaSearch /></div>
          )}
        </form>
      </div> 
    </>
  )
}