import axios from "axios";
import React, { useContext, useEffect, useState } from 'react';
import { inputcontext } from "../App";
import Antonyms from "./Antonyms";
import Example from "./Example";
import MeaningList from "./MeaningList";
import Synonym from "./Synonym";

axios.defaults.baseURL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

const ResultList = () => {
  const {inputvalue}=useContext(inputcontext);
  const [response,setresponse]=useState(null);
  const [error,seterror]=useState("");
  const [loading,setloading]=useState(false);
  const fetchdata = async (param) => {
    try {
      setloading(true);
      const res = await axios(`/${param}`);
      setresponse(res.data); // Correct usage
      seterror(null);
    } catch (err) {
      seterror(err);
    } finally {
      setloading(false);
    }
  };
  
  useEffect(()=>{
  if(inputvalue.length){
    fetchdata(inputvalue);
  }
  },[inputvalue]);
console.log(response);

  if(loading) {
    return (
      <div className="flex flex-col space-y-3 animate-pulse p-4 container mx-auto max-w-2xl">
        <div className="h-6 bg-gray-300 mt-5 rounded-md"></div>
        <div className="h-40 bg-gray-300 mt-5 rounded-md"></div>
        <div className="h-8 bg-gray-300 mt-5 rounded-md"></div>
        <div className="h-40 bg-gray-300 mt-5 rounded-md"></div>
      </div>
    )
  }

  if(error){
    return <h3 className="text-center mt-10 font-semibold text-gray-500">No Definition Found</h3>
  }
  return (
    <div className='container mx-auto p-4 max-w-2xl'>
     { response && (
        <div>
   <h3 className="text-2xl font-bold mt-4">Meaning & definitions:</h3>
   <MeaningList mean={response}/>

   <h3 className="text-2xl font-bold mt-4">Examples:</h3>
   <Example mean={response}/>
   <h3 className="text-2xl font-bold mt-4">Synonyms:</h3>
   <Synonym mean={response}/>
   <h3 className="text-2xl font-bold mt-4">Antonym:</h3>
   <Antonyms mean={response}/>
      </div>
      )}
    </div>
  )
}

export default ResultList
