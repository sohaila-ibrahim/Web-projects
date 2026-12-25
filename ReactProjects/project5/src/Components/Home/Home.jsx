import { useState } from "react";

function Home() {
    let [count, setCount] = useState(0);
    let [userName, setUserName] = useState('');
    const [user, setUser] = useState({ fullName: 'Sohaila', age: 24, gender: 'famale' });
    const [friends, setFriends] = useState([]);

    function changeCount() {
        setCount(Math.round(Math.random() * 100
        ));
    }

    return (
        <section className="text-center mt-10">
            <h2 className="text-3xl font-bold text-blue-600">Welcome to Home Page</h2>
            <p className="mt-3 text-gray-700">This is the main page of your website.</p>

            <h2 className={count >= 30 ? 'bg-blue-400' : 'bg-amber-950'}>count :{count}</h2>
            <button onClick={changeCount} className="text-xl bg-amber-900 text-blue-50 rounded-2xl">Change Count</button>

            <h2 className='text-2xl'>userName : {user.fullName}
            </h2>
            <h2 className='text-2xl'>age :
                {user.age}
            </h2>
            <h2 className='text-2xl'>gender :
                {user.gender}
            </h2>
        </section>
    );
}

export default Home;
