import React, { memo } from 'react'
import Filter from './Filter';
import DownloadedTable from './DownloadedTable';

const FilterAndTable=()=> {
  return (
    <div className='block xl:flex xl:flex-row mx-[10px] sm:mx-[50px] md:mx-[80px] lg:mx-[120px] my-6  xl:items-start xl:justify-start'>
          <Filter/>
          <DownloadedTable/>
    </div>
  )
}

export default  memo(FilterAndTable);