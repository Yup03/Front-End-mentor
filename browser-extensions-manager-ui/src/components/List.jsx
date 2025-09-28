import { useState } from "react"
import ExtData from "../data.json"
import Card from "./Card"
import Btn from "./Btn"

const List = () => {
  const [data, setData] = useState(ExtData)
  const [filter, setFilter] = useState("all")

  const filteredExtData = data.filter(ext => {
    if (filter === "active") {
      return ext.isActive
    } else if (filter === "inactive") {
      return !ext.isActive
    }
    return true // For 'all' filter, return all items
  })

  const deleteExt = name => {
    setData(prevData => prevData.filter(item => item.name !== name))
  }
  const toggleExtState = (name, isActive) => {
    setData(prevData =>
      prevData.map(item =>
        item.name === name ? { ...item, isActive: !isActive } : item
      )
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10 sm:mb-4 gap-3">
        <h1 className="text-4xl sm:text-3xl font-bold mb-3">Extensions list</h1>
        <div className="flex gap-2">
          <Btn
            filter={filter}
            handleClick={() => {
              setFilter("all")
            }}
          >
            All
          </Btn>
          <Btn
            filter={filter}
            handleClick={() => {
              setFilter("active")
            }}
          >
            Active
          </Btn>
          <Btn
            filter={filter}
            handleClick={() => {
              setFilter("inactive")
            }}
          >
            Inactive
          </Btn>
        </div>
      </div>
      <ul className="text-neutral-900 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExtData.map(item => (
          <Card
            key={item.name}
            {...item}
            extData={item}
            deleteExt={deleteExt}
            toggleExtState={toggleExtState}
          />
        ))}
      </ul>
    </div>
  )
}
export default List
