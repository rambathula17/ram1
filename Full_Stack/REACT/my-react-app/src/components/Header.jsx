import { List } from "./list.jsx";
import { Btn } from "./button.jsx";
export function Header(){
    return (
    <div className="Header">
      <div className="logo">CoroVidya</div>
      <List/>
      <Btn/>
    </div>
  );
}
