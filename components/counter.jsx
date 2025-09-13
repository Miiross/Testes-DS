import { Button } from "./button";

export const Counter = ({ onIncrement, onDecrement }) => {
    return (
        <div>
            <Button onClick={onDecrement}>-</Button>
            <Button onClick={onIncrement}>+</Button>
        </div>
    );

};