'use client'
import { useState } from 'react'
import ClientList from "./custList"

const CustParent = ({ data }) => {
  const [customer, setCustomer] = useState(0);
  const handleCustdUpdate = (newCust: any) => {
    setCustomer(newCust);
  };

  return (
    <>
      <h2>{data[customer].FULLNAME}</h2>
      <div className="h-200 grid grid-cols-2">
        <ClientList data={data} handleCustdUpdate={handleCustdUpdate} />
        <div>
          {/* <pre>{JSON.stringify(data[customer], null, 2)}</pre> */}
          <p>Name: {data[customer].NAME}</p>
          <p>FULLNAME: {data[customer].FULLNAME}</p>
          <p>IPN: {data[customer].IPN}</p>
          <p>ADR: {data[customer].ADR}</p>
          <p>SITY: {data[customer].SITY}</p>
          <p>ZIPCODE: {data[customer].ZIPCODE}</p>
          <p>EDROPU: {data[customer].EDROPU}</p>
          <p>POSTADR: {data[customer].POSTADR}</p>
          <p>POSTADR: {data[customer].POSTADR}</p>
          <p>Orders count: {data[customer].pax.length}</p>
        </div>
      </div>
    </>
  )
}

export default CustParent