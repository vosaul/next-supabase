'use client'

export default function ClientList({ data }) {
  return (
    <div className="grid gap-1">
      {data.map(item => (
        <>
        <button key={item.NCUST} >
          {item.NAME}
        </button>
        {customer != null ? <p>{customer}</p> : null}
        </>
      ))}
    </div>
  )
}