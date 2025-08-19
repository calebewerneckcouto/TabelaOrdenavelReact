import React from 'react'

const TableHeader = ({onColumnClick}) => {
  return (
   <thead>

    <tr>
      <th onClick={()=> onColumnClick("id")}>Id</th>
      <th onClick={()=> onColumnClick("nome")}>Nome</th>
      <th onClick={()=> onColumnClick("idade")}>Idade</th>
      <th onClick={()=> onColumnClick("cargo")}>Cargo</th>

    </tr>

   </thead>

  )
}

export default TableHeader