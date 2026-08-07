"use client"
import {useState, useEffect} from "react"
import {supabaseClient} from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"
import {AddStudentDialog} from "./_components/AddStudentDialog"

export default function Home() {
  const [names, setNames] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [teacher, setTeacher] = useState("");
  const [classes, setClasses] = useState([]);
  const [isOpen, setIsOpen] = useState(false)

  const DB = supabaseClient();

  const handleName = (e) => {
    setNames(e.target.value);
  };

  const handleRoomNumber = (e) => {
    setRoomNumber(e.target.value);
  };

  const handleTeacherName = (e) => {
    setTeacher(e.target.value);
  };

  const createClasses = async () => {
    await DB.from("class").insert({
      name: names,
      roomNumber: roomNumber,
      teacher: teacher
    });
  };

  useEffect(() => {
    const setData = async () => {
      const response = await DB.from('class').select('*');
      setData(response.data);
    };
    setData();
  }, []);
  const openDialog = () => {
    setIsOpen = (true)
  }

  return (
    <>
      <input placeholder="name" onChange={handleName} value={names} />
      <input placeholder="room number" onChange={handleRoomNumber} value={roomNumber} />
      <input placeholder="teacher name" onChange={handleTeacherName} value={teacher} />
      <button onClick={openDialog}>create class</button>
      {classes.map((item)=>{
        return (
          <div key={item.id}>
            {item.names} {item.roomNUmber} {item.teacherName}
          </div>
        )
      })}
     
    </>
  );
}   
        
  
          

