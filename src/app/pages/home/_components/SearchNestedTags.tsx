import React, { memo } from 'react'
import SearchNestedTags0 from './SearchNestedTags0';
import SearchNestedTags1 from './SearchNestedTags1';
import SearchNestedTags2 from './SearchNestedTags2';

const SearchNestedTags=()=>{
  return (<><SearchNestedTags0/>
    <SearchNestedTags1/>
    <SearchNestedTags2/>
    </>)
}

export default memo(SearchNestedTags);