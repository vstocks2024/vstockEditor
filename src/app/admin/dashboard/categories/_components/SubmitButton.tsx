'use client'
 
import { Button } from 'flowbite-react'
import { useFormStatus } from 'react-dom'
 
export function SubmitButton() {
  const { pending } = useFormStatus();
 
  return (
    <Button
          className={`${pending ? "cursor-wait" : "cursor-pointer"}  w-[200px]` }
          disabled={pending }
          type="submit"
        >
          {pending ? "Submitting" : "Submit"}
        </Button>
  )
}