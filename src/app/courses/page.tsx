import AboutJoinSection from '@/components/course/AboutJoinSection'
import Subbanner from '@/components/global/Subbanner'
import MainTemplates from '@/templates/MainTemplates'
import React from 'react'


import type { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "",
  description:
    "",
};


const page = () => {
  return (
    <>
    
        <MainTemplates>
            <Subbanner heading='Courses'/>
            <AboutJoinSection/> 
        </MainTemplates>
    
    </>
  )
}

export default page