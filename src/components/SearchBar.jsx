import React from 'react'

const SearchBar = ({searchTerm,setSearchTerm}) => {


  return (
    <input
    className='searchBar' 
    type="text" 
    placeholder='Pesquisa por nome ou cargo'
    value={searchTerm}
    onChange={(e)=>setSearchTerm(e.target.value)}/>
  )
}

export default SearchBar