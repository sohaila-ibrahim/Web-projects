import React from 'react'

//Button component
function Button({ onClick, label, color }) {
    // base classes shared by buttons
    const baseClasses = 'font-bold py-2 px-4 rounded text-white';

    //color can be  'red', 'green','gray'.
    const colorClasses = color ==="green" ? 'bg-green-500 hover:bg-green-700': color ==="red" ?'bg-red-500 hover:bg-red-700': color === "gray"?'bg-gray-400 hover:bg-gray-600'
    :'bg-gray-500 hover:bg-gray-700';

    return (
    <button onClick={onClick} className={`${baseClasses} ${colorClasses}`}>
        {label}
    </button>
    );
}
export default Button;
