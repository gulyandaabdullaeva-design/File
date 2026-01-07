import { useSelector, useDispatch } from "react-redux";
import { setRed, setGreen, setBlue, setRandom } from "../store/store";

export default function ColorPicker() {
    const color = useSelector(s => s.color.value);
    const dispath = useDispatch();

    return (
        <div style={{ backgroundColor: color, padding: "20px" }}>
            <h2>Цвет фона: {color}</h2>
            <button onClick={() => dispath(setRed())}>Красный</button>
            <button onClick={() => dispath(setGreen())}>Зеленый</button>
            <button onClick={() => dispath(setBlue())}>Синий</button>
            <button onClick={() => dispath(setRandom())}>Случайный</button>
            
        </div>
    )
}