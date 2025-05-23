import { Label, Textarea } from 'flowbite-react'
import React, { memo } from 'react'

const VideoDescription=()=> {
  return (
         <div>
           <div className="my-2 block">
             <Label
               className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
               htmlFor="videodescription"
             >
               Video Description
             </Label>
           </div>
           <Textarea
             className=" w-full h-[150px]  resize-none "
             id="videodescription"
             name="videodescription"
             placeholder="Enter Video Description"
             required
           />
         </div>
  )
}

export default  memo(VideoDescription);