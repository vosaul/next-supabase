'use client'

export default function ClientList({ data, handleCustdUpdate }) {
    const handleClick = (custFullname: number) => {
    handleCustdUpdate(custFullname);
  };
console.log("******", handleCustdUpdate)
  return (
    <div className="grid gap-1 max-h-[70vh] overflow-y-auto">
      {data.map((item, index:number) => (
        <div key={item.NCUST}>
          <button className='cursor-pointer'
             
             onClick={() => handleClick(index)}
          >
            {item.NAME}
          </button>
        </div>
      ))}
    </div>
  )
}
