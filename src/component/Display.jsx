"use client"
import { addUser, removeUser, setValue } from '@/lib/slice';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const Display = () => {

    const [s, setS] = useState('')
    const data = useSelector(v => v.counter.users)
    const val = useSelector(v => v.counter.setName)
    const d = useDispatch()
    // console.log(data)

    return (
        <div className='p-5 m-5 border w-fit'>
            <input onChange={(e) => setS(e.target.value)} type="text" placeholder='Input Field' className='border py-1 rounded-xl'/>
            <button onClick={() => d(addUser(s))} className='py-1 px-3 bg-green-500 text-black rounded-2xl font-bold'>Add</button>

            <h2 className='text-yellow-500 font-bold my-5'>List Items:</h2>
            <div>
                {
                    data.map(v => (
                        <h2 key={v.id}>{v.name} <span onClick={() => d(removeUser(v.id))} className='px-3 ml-3 bg-blue-500 text-black rounded-2xl font-bold cursor-pointer'>remove</span></h2>
                    ))
                }
            </div>
            <div>
                Name: {val}
                <button onClick={() => d(setValue("Boss"))} className='px-3 ml-3 bg-cyan-700 text-white rounded-2xl cursor-pointer'>change</button>
            </div>
        </div>
    );
};

export default Display;