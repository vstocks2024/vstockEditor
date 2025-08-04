import React, { memo } from 'react'
import SearchTags0 from './SearchTags0'
import SearchTags1 from './SearchTags1'
import SearchTags2 from './SearchTags2'

const SearchTags=()=>{
  return (
    <>
    <SearchTags0/>
    <SearchTags1/>
    <SearchTags2/>
    </>
  )
}

export default memo(SearchTags);