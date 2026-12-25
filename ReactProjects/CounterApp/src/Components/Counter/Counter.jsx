import { React, useState } from 'react';
import Button from '../Button/Button.jsx';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen pt-20">
            <h1 className="text-4xl mb-6 text-white">Count: {count}</h1>
    
            <div className='flex gap-4'>
                <Button label="+" color="green" onClick={() => setCount(count + 1)} />
                <Button label="-" color="red" onClick={() => setCount(count - 1)} />
                <Button label="Reset" color="gray" onClick={() => setCount(0)} />
            </div>
        </div>
    );
}

export default Counter;
