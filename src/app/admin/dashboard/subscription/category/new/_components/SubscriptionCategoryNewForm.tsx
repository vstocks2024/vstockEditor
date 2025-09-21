"use client";
import  { memo, useActionState } from 'react';
import { Button } from 'flowbite-react';
import CategoryName from './CategoryName';
import CategoryImage from './CategoryImage';
import { handleSubscriptionCategoryData } from '@/actions/admin/dashboard/subscription-category';
import SubscriptionCategoryTableBtn from '../../_components/SubscriptionCategoryTableBtn';

const initialState = {
  name:  undefined,
  image: undefined,
  status: undefined,
  statusCode:undefined,
  message:  undefined,
};

const SubscriptionCategoryNewForm=()=>{
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [data, action, pending] = useActionState(
      handleSubscriptionCategoryData,
      initialState
    );
  return (<div>
  <div className='flex flex-row items-center justify-end'><SubscriptionCategoryTableBtn/></div>
    <form action={action} className="mx-2 my-2 p-4  w-full flex-col  gap-4 border-2  rounded-md border-gray-400">
     <CategoryName/>
     <CategoryImage/>
 
          <div className="flex flex-row mt-4 mb-2 items-center space-x-4">
             <Button
               className={`${
                 pending ? "cursor-wait" : "cursor-pointer"
               } w-[200px] focus:outline-none`}
               disabled={pending}
               type="submit"
             >
               {pending ? "Submitting" : "Submit"}
             </Button>
             <Button outline className="w-[200px]" type="reset">
               Reset
             </Button>
           </div>
    </form>
    {data && <p className={`${data.status==="OK" ?  "text-green-500":"text-red-500"} text-sm`}>{data?.message}</p> }
    </div>
  )
}

export default memo(SubscriptionCategoryNewForm);





