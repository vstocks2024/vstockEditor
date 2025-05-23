import { Label, TextInput } from 'flowbite-react';
import React, { memo } from 'react'

const VideoName=()=>{
  return (
          <div>
            <div className="my-2 block">
              <Label
                className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
                htmlFor="videoname"
              >
                Video Name
              </Label>
            </div>
            <TextInput
              name="videoname"
              type="text"
              placeholder="Enter Video Name"
              required
            />
          </div>
  )
}

export default memo(VideoName);