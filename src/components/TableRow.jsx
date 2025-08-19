import React from 'react'

const TableRow = ({row}) => {
  return (
    <tr>
      <td>{row.id}</td>
      <td>{row.nome}</td>
       <td>{row.idade}</td>
        <td>{row.cargo}</td>
    </tr>
  )
}

export default TableRow