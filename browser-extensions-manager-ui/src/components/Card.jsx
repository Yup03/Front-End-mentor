import Btn from "./Btn"
import Switcher from "./Switcher"

const Card = ({ extData, deleteExt, toggleExtState }) => {
  const { name, description, logo, isActive } = extData
  return (
    <li className="bg-neutral-0 dark:bg-neutral-700/50 px-3 py-4 rounded-xl shadow-sm space-y-4 flex flex-col justify-between">
      <div className="flex gap-3">
        <img src={logo} alt={`${name}'s logo`} className="w-12 h-12" />
        <div className="space-y-1">
          <h3 className="font-bold dark:text-neutral-0">{name}</h3>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            {description}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Btn variant="del" handleClick={() => deleteExt(name)}>
          Remove
        </Btn>
        <Switcher
          isActive={isActive}
          handleSwitch={() => {
            toggleExtState(name, isActive)
            console.log(isActive)
          }}
        />
      </div>
    </li>
  )
}
export default Card
